import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";
import { Code2, Server, Database, Lightbulb } from "lucide-react";

const pillars = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    desc: "React, TypeScript, and modern CSS — building responsive, accessible UIs that feel fast and work at every screen size.",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    desc: "Node.js and Express — designing RESTful APIs, handling authentication, real-time WebSocket events, and middleware pipelines.",
  },
  {
    icon: Database,
    title: "Database Modeling",
    desc: "PostgreSQL and MongoDB — writing schemas, migrations, and queries that keep data consistent and applications reliable.",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    desc: "Building software that addresses real problems — from an Ethiopian rental marketplace to a digitized rotating savings platform.",
  },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-24 relative overflow-hidden" ref={ref}>
      <SectionGlow variant="cyan-tl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          number="01"
          eyebrow="About Me"
          title="Who I am &"
          titleAccent="how I work"
          align="left"
        />

        <div>

          {/* Biography */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-3 sm:space-y-4 mb-6 sm:mb-8"
            >
              <p className="text-xs sm:text-sm lg:text-[15px] text-muted-foreground leading-relaxed max-w-[64ch]">
                I'm a full-stack developer completing my{" "}
                <strong className="text-foreground font-medium">B.Sc. in Software Engineering at Haramaya University</strong>,
                Ethiopia. My path into software engineering started from genuine curiosity — wanting
                to understand how the digital products people use every day are actually built.
              </p>
              <p className="text-xs sm:text-sm lg:text-[15px] text-muted-foreground leading-relaxed max-w-[64ch]">
                Over the past few years I've grown from learning HTML and JavaScript into building
                complete, production-deployed applications. I work across the entire stack: React
                and TypeScript interfaces, Node.js APIs, PostgreSQL and MongoDB databases. I'm
                particularly drawn to projects that solve practical problems — the kind of tools
                people genuinely need.
              </p>
              <p className="text-xs sm:text-sm lg:text-[15px] text-muted-foreground leading-relaxed max-w-[64ch]">
                When I'm not building, I'm reading about software architecture, contributing to
                personal experiments, or thinking through how to make existing systems cleaner and
                more maintainable. I'm currently open to full-stack engineering roles and
                collaborative projects.
              </p>
            </motion.div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.22 }}
              className="flex flex-wrap gap-2 sm:gap-2.5 mb-8 sm:mb-10 lg:mb-12"
            >
              <button
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-3 sm:px-4 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-[#06070B] font-semibold text-xs sm:text-sm transition-colors cursor-pointer active:scale-[0.98]"
              >
                See my projects
              </button>
              <button
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-1.5 h-8 sm:h-9 px-3 sm:px-4 rounded-lg border border-border text-xs sm:text-sm font-medium text-foreground hover:border-cyan-400/50 hover:text-cyan-500 dark:hover:text-cyan-400 transition-colors cursor-pointer active:scale-[0.98]"
              >
                Get in touch
              </button>
            </motion.div>

            {/* Four pillars — what I do */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="font-mono text-[9px] sm:text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-3 sm:mb-4">
                What I focus on
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {pillars.map((p, i) => {
                  const Icon = p.icon;
                  return (
                    <motion.div
                      key={p.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.35 + i * 0.07 }}
                      className="p-3 sm:p-4 rounded-lg sm:rounded-xl border border-border bg-surface/50 dark:bg-white/[0.02] hover:border-cyan-400/30 dark:hover:border-cyan-400/25 transition-colors"
                    >
                      <div className="flex items-center gap-2 sm:gap-2.5 mb-1.5 sm:mb-2">
                        <Icon size={14} className="sm:w-[15px] sm:h-[15px] text-cyan-500 dark:text-cyan-400 shrink-0" />
                        <h3 className="text-xs sm:text-sm font-semibold text-foreground">{p.title}</h3>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>


        </div>
      </div>
    </section>
  );
}
