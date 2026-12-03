import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ExternalLink,
  Github,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { SectionGlow } from "./SectionGlow";

import eLearnImage from "../image/e-learn.jpg";
import kirayBetHero from "../image/kiray-bet-hero.jpg";
import kirayBetListings from "../image/kiray-bet-listings.jpg";
import kirayBetFeatures from "../image/kiray-bet-features.jpg";
import ecommerceImage from "../image/ecommerce.jpg";
import equbImage from "../image/equb.jpg";
import chatImage from "../image/chat.jpg";
import cafeImage from "../image/cafe.jpg";
import teamflowBoard from "../image/teamflow-board.png";
import teamflowDashboard from "../image/teamflow-dashboard.png";
import teamflowMyTasks from "../image/teamflow-mytasks.png";
import teamflowCalendar from "../image/teamflow-calendar.png";
import teamflowTeam from "../image/teamflow-team.png";

interface Project {
  id: number;
  categoryLabel: string;
  domainUrl: string;
  title: string;
  subtitle: string;
  year: string;
  problem: string;
  solution: string;
  description: string;
  tech: string[];
  features: string[];
  architectureNotes: string;
  image: string;
  screenshots: string[];
  demo?: string;
  github: string;
}

const projects: Project[] = [
  {
    id: 7,
    categoryLabel: "Team Collaboration SaaS",
    domainUrl: "project-management-tool-peach-xi.vercel.app",
    title: "TeamFlow",
    subtitle: "Project Management & Team Collaboration Platform",
    year: "2026",
    problem: "Team task tracking, communication, and scheduling can be easier to manage when they share one workspace.",
    solution: "Built a multi-tenant collaboration platform with real-time Kanban boards, role-based access control, milestone calendars, and WebSocket events.",
    description: "A full-stack project management platform with team workspaces, Kanban boards, role-based permissions, calendars, personal task queues, discussions, and transactional emails.",
    tech: ["React", "TypeScript", "Vite", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Socket.IO", "Tailwind CSS"],
    features: [
      "Separate workspaces for teams and their project data",
      "Real-time drag-and-drop Kanban boards using Socket.IO",
      "Platform, workspace, and project-level roles and permissions",
      "Argon2id password hashing, JWT access tokens, and rotating refresh tokens",
      "Milestone calendar and unified personal 'My Tasks' queue",
      "Threaded task comments and real-time activity updates",
    ],
    architectureNotes: "React + TypeScript frontend with an Express API and PostgreSQL/Prisma database. Socket.IO broadcasts board and activity updates; Argon2id password hashes and rotating JWT refresh tokens.",
    image: teamflowBoard,
    screenshots: [teamflowBoard, teamflowDashboard, teamflowMyTasks, teamflowCalendar, teamflowTeam],
    demo: "https://project-management-tool-peach-xi.vercel.app",
    github: "https://github.com/Yerosan-Girma/project-management-tools",
  },
  {
    id: 1,
    categoryLabel: "Real Estate Marketplace",
    domainUrl: "kiray-bet-wine.vercel.app",
    title: "Kiray Bet (ኪራይ ቤት)",
    subtitle: "Ethiopian Home Rental Marketplace",
    year: "2024",
    problem: "Finding and comparing rentals can be difficult when listings, contact details, and lease steps are spread across different channels.",
    solution: "Created a rental marketplace with property search and map browsing, direct inquiries, role-based dashboards, and lease document workflows.",
    description: "A home rental marketplace connecting tenants, property owners, and brokers across Addis Ababa, with property search, map exploration, direct inquiries, role-based dashboards, and lease documents.",
    tech: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "WebSockets", "Tailwind CSS"],
    features: [
      "Verified home & apartment listings with high-resolution photo galleries",
      "Interactive map search and neighborhood exploration across Ethiopia",
      "Role-based portals: Tenant discovery, Owner management, and Broker dashboards",
      "Direct tenant-broker messaging and real-time inquiry handling",
      "Admin approval workflows for broker credentials and property validation",
      "Instant digital lease generation and transparent rental terms",
    ],
    architectureNotes: "React and TypeScript frontend. Express API and MongoDB store property data; WebSockets support real-time messaging.",
    image: kirayBetHero,
    screenshots: [kirayBetHero, kirayBetListings, kirayBetFeatures],
    demo: "https://kiray-bet-wine.vercel.app",
    github: "https://github.com/Yerosan-Girma/Kiray-bet",
  },
  {
    id: 2,
    categoryLabel: "Online Education LMS",
    domainUrl: "e-learning-three-phi.vercel.app",
    title: "E-Learning Platform",
    subtitle: "Online Course Delivery & Certification",
    year: "2024",
    problem: "This project brings course materials, assessments, and completion certificates into one learning platform.",
    solution: "Built course and lesson flows, student and instructor roles, graded quizzes, and PDF certificate generation.",
    description: "A comprehensive education platform for online learning with courses, lessons, resources, quizzes, and certificate generation. Students can access content, take assessments, and earn certificates on completion.",
    tech: ["React", "Node.js", "Express.js", "PostgreSQL", "JavaScript", "HTML/CSS"],
    features: [
      "Course and lesson management system with granular progress tracking",
      "Interactive quizzes with automated scoring and instant feedback",
      "Digital resources library for supplementary course materials",
      "Dynamic certificate generation upon verified course completion",
      "Role-based permissions (Admin / Instructor / Student)",
    ],
    architectureNotes: "PostgreSQL schema tracks users, course enrollments, lesson progress, and quiz results.",
    image: eLearnImage,
    screenshots: [eLearnImage],
    demo: "https://e-learning-three-phi.vercel.app/",
    github: "https://github.com/Yerosan-Girma/E-leraning",
  },
  {
    id: 3,
    categoryLabel: "Multi-Vendor Commerce",
    domainUrl: "e-commerce-navy-mu-90.vercel.app",
    title: "MarketHub — E-Commerce",
    subtitle: "Multi-Storefront Marketplace Platform",
    year: "2023",
    problem: "This project explores seller storefronts, catalog management, checkout, and order tracking in one marketplace.",
    solution: "Built vendor storefronts, inventory management, category search, shopping cart flows, and Stripe checkout.",
    description: "A full-featured multi-vendor marketplace enabling sellers to manage their own storefronts, products, and incoming orders. Includes vendor analytics, catalog search, shopping cart, and Stripe payment processing.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Context API", "Stripe"],
    features: [
      "Multi-vendor architecture with dedicated seller management panels",
      "Product catalog with dynamic price and category filters",
      "End-to-end payment processing integration with Stripe",
      "Persistent cart state, customer wishlists, and order status lifecycle",
    ],
    architectureNotes: "Product models separate seller inventory from customer cart data. Stripe webhook handling updates payment and order status.",
    image: ecommerceImage,
    screenshots: [ecommerceImage],
    demo: "https://e-commerce-navy-mu-90.vercel.app/",
    github: "https://github.com/Yerosan-Girma/E-commerce",
  },
  {
    id: 4,
    categoryLabel: "Real-Time / WebSockets",
    domainUrl: "GitHub Repository",
    title: "WabiSeminar Live",
    subtitle: "Live Webcast & Real-Time Meeting App",
    year: "2024",
    problem: "The app supports online seminars with participant presence, chat, and audience feedback.",
    solution: "Built room creation, participant lists, live chat, and WebSocket signaling for seminar sessions.",
    description: "A real-time communication platform for live seminars, with room creation, video and text messaging via WebSockets, attendee presence tracking, and feedback collection.",
    tech: ["React", "WebSockets", "Node.js", "Express.js", "JavaScript", "CSS3"],
    features: [
      "Instant seminar room generation with unique meeting tokens",
      "Real-time text chat stream with WebSocket bidirectional sync",
      "Attendee presence tracking and live participant count indicator",
      "Interactive audience feedback polling and question queue",
    ],
    architectureNotes: "Node.js WebSocket server broadcasts room, participant, and chat events.",
    image: chatImage,
    screenshots: [chatImage],
    github: "https://github.com/Yerosan-Girma/WabiSkills-Seminar-Live",
  },
  {
    id: 5,
    categoryLabel: "Digital Fintech / ROSCA",
    domainUrl: "GitHub Repository",
    title: "Digital Equb (ዲጂታል እቁብ)",
    subtitle: "Traditional Rotational Savings Platform",
    year: "2024",
    problem: "This project digitizes rotating savings group records and payout scheduling.",
    solution: "Built group management flows for contributions, rotating payout rounds, and payment status tracking.",
    description: "A web application for managing Ethiopian rotating savings groups, with contribution records, payout rounds, member details, and payment status.",
    tech: ["JavaScript", "HTML5", "CSS3", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Digital Equb group creation with customized contribution amounts and schedules",
      "Automated round rotation and payout recipient assignment",
      "Transparent contribution ledger accessible by all verified members",
      "Member identity profiles and payment confirmation workflows",
    ],
    architectureNotes: "Data models cover groups, members, contributions, and payout rounds, with payment confirmations for tracking.",
    image: equbImage,
    screenshots: [equbImage],
    github: "https://github.com/Yerosan-Girma/Digital-Equb",
  },
  {
    id: 6,
    categoryLabel: "Hospitality & Dining",
    domainUrl: "haven-cafe-five.vercel.app",
    title: "Future Cafe",
    subtitle: "Modern Restaurant & Reservation Portal",
    year: "2024",
    problem: "This project combines a digital menu with an online reservation request flow for a cafe.",
    solution: "Built a responsive restaurant site with a categorized menu, reservation form, location details, and customer inquiry form.",
    description: "A restaurant web platform with dynamic categorized food & beverage menus, online table reservation engine, and customer inquiries.",
    tech: ["React", "JavaScript", "Tailwind CSS", "HTML5", "Responsive UI"],
    features: [
      "Categorized food & beverage menu with pricing and dietary indicators",
      "Table reservation request engine with date and time picker",
      "Interactive location map, operating hours, and contact channels",
      "Responsive typography and fluid mobile navigation",
    ],
    architectureNotes: "Built with React and utility-first CSS, with layouts that adapt to smaller screens.",
    image: cafeImage,
    screenshots: [cafeImage],
    demo: "https://haven-cafe-five.vercel.app",
    github: "https://github.com/Yerosan-Girma/Haven-Cafe-Bistro",
  },
];

// First 3 get large cards; last 4 get compact horizontal cards
const largeProjects = projects.slice(0, 3);
const compactProjects = projects.slice(3);

function techColor(tech: string) {
  const t = tech.toLowerCase();
  if (t.includes("react")) return "text-cyan-700 dark:text-cyan-300 border-cyan-600/30 dark:border-cyan-500/30 bg-cyan-500/10";
  if (t.includes("typescript")) return "text-blue-700 dark:text-blue-300 border-blue-600/30 dark:border-blue-500/30 bg-blue-500/10";
  if (t.includes("node") || t.includes("express")) return "text-emerald-700 dark:text-emerald-300 border-emerald-600/30 dark:border-emerald-500/30 bg-emerald-500/10";
  if (t.includes("mongo") || t.includes("postgres") || t.includes("prisma") || t.includes("sql")) return "text-indigo-700 dark:text-indigo-300 border-indigo-600/30 dark:border-indigo-500/30 bg-indigo-500/10";
  if (t.includes("socket") || t.includes("stripe")) return "text-amber-700 dark:text-amber-300 border-amber-600/30 dark:border-amber-500/30 bg-amber-500/10";
  return "text-slate-700 dark:text-slate-200 border-border bg-surface-raised";
}

/* ============================================================
   Project Detail Modal
   ============================================================ */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const images = project.screenshots.length > 0 ? project.screenshots : [project.image];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[80] flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto" onClick={onClose}>
      <div className="fixed inset-0 bg-black/82 backdrop-blur-md" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 14 }}
        transition={{ type: "spring", stiffness: 340, damping: 30 }}
        className="relative max-w-3xl w-full bg-[#0C0C14] border border-white/10 rounded-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col my-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Screenshot area */}
        <div className="relative shrink-0 h-40 xs:h-48 sm:h-64 md:h-72 bg-black overflow-hidden">
          <img
            src={images[activeIdx]}
            alt={`${project.title} screenshot ${activeIdx + 1}`}
            className="w-full h-full object-cover object-top"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C14]/90 via-transparent to-black/30 pointer-events-none" />

          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white flex items-center justify-center border border-white/20 cursor-pointer z-20 hover:bg-black/90 transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>

          {images.length > 1 && (
            <>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                {images.map((_, i) => (
                  <button key={i} onClick={() => setActiveIdx(i)}
                    className={`h-1 rounded-full cursor-pointer transition-all ${activeIdx === i ? "w-5 bg-cyan-400" : "w-1.5 bg-white/30"}`}
                    aria-label={`Screenshot ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => setActiveIdx(i => i === 0 ? images.length - 1 : i - 1)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center border border-white/15 cursor-pointer hover:bg-black/80 transition-colors"
                aria-label="Previous"
              ><ChevronLeft size={16} /></button>
              <button
                onClick={() => setActiveIdx(i => i === images.length - 1 ? 0 : i + 1)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center border border-white/15 cursor-pointer hover:bg-black/80 transition-colors"
                aria-label="Next"
              ><ChevronRight size={16} /></button>
            </>
          )}
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-4 text-left">
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-cyan-500 dark:text-cyan-400 mb-1">
              {project.categoryLabel} · {project.year}
            </p>
            <h2 id="project-modal-title" className="text-lg sm:text-xl font-semibold font-display text-white">{project.title}</h2>
            <p className="text-sm text-white/50 mt-0.5">{project.subtitle}</p>
          </div>

          <p className="text-sm text-white/65 leading-relaxed">{project.description}</p>

          <div className="grid sm:grid-cols-2 gap-3">
            {[{ label: "Problem", text: project.problem }, { label: "Solution", text: project.solution }].map(({ label, text }) => (
              <div key={label} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-1">{label}</p>
                <p className="text-xs text-white/60 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">Key Features</p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {project.features.slice(0, 4).map((f, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-white/60 p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <CheckCircle2 size={13} className="text-cyan-500 shrink-0 mt-0.5" />
                  <span className="leading-snug">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">Architecture</p>
            <p className="text-xs text-white/55 leading-relaxed p-3 rounded-lg bg-white/[0.02] border border-white/[0.05] font-mono">{project.architectureNotes}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map(t => (
              <span key={t} className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono border ${techColor(t)}`}>{t}</span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5 pt-3 border-t border-white/[0.07]">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-[#06070B] font-semibold text-xs transition-colors cursor-pointer">
                Live site <ExternalLink size={12} />
              </a>
            )}
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg border border-white/15 text-white/80 font-semibold text-xs hover:border-cyan-400/50 hover:text-white transition-colors cursor-pointer">
              <Github size={13} /> GitHub
            </a>
            <button onClick={onClose}
              className="ml-auto h-9 px-4 rounded-lg text-white/40 hover:text-white/70 text-xs cursor-pointer transition-colors">
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ============================================================
   Large project card
   ============================================================ */
function LargeCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const [activeShot, setActiveShot] = useState(0);
  const shots = project.screenshots;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group rounded-2xl bg-surface border border-border shadow-sm hover:border-cyan-500/50 dark:hover:border-cyan-400/40 overflow-hidden transition-colors duration-300 text-left"
    >
      {/* Image */}
      <button type="button" onClick={onOpen}
        className="block w-full text-left cursor-pointer"
        aria-label={`View details for ${project.title}`}
      >
        <div className="relative overflow-hidden bg-black/50" style={{ aspectRatio: "16/9" }}>
          <img
            src={shots[activeShot] ?? project.image}
            alt={project.title}
            loading={index === 0 ? "eager" : "lazy"}
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-500 md:group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />

          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-sm text-[10px] font-mono tracking-wide uppercase text-white/80">
            {project.categoryLabel}
          </span>
          <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 flex items-center justify-center text-white md:opacity-0 md:group-hover:opacity-100 transition-opacity">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </button>

      {/* Thumbnail strip for multi-screenshot projects */}
      {shots.length > 1 && (
        <div className="flex gap-1 sm:gap-1.5 px-3 sm:px-4 pt-2 sm:pt-3 pb-2 overflow-x-auto">
          {shots.slice(0, 5).map((s, i) => (
            <button key={i} onClick={() => setActiveShot(i)}
              className={`h-7 sm:h-9 w-10 sm:w-16 rounded overflow-hidden shrink-0 border transition-all cursor-pointer ${activeShot === i ? "border-cyan-400/70" : "border-border opacity-50 hover:opacity-80"}`}
              aria-label={`Screenshot ${i + 1}`}
            >
              <img src={s} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      {/* Text content */}
      <div className="p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-2 sm:gap-3 mb-1.5">
          <h3 className="text-base sm:text-lg font-bold font-display text-slate-950 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <span className="font-mono text-[11px] font-bold text-slate-600 dark:text-slate-300 shrink-0">{project.year}</span>
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-relaxed mb-3 line-clamp-2">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech.slice(0, 5).map(t => (
            <span key={t} className={`px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold border ${techColor(t)}`}>{t}</span>
          ))}
          {project.tech.length > 5 && (
            <span className="px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-mono font-semibold text-slate-700 dark:text-slate-300 border border-border">+{project.tech.length - 5}</span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 h-8 px-3 rounded-lg bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-[#06070B] font-bold text-xs transition-colors cursor-pointer">
              Live <ExternalLink size={11} />
            </a>
          )}
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 h-8 px-3 rounded-lg border border-border bg-surface-raised/60 text-slate-900 dark:text-white text-xs font-semibold hover:border-cyan-500/60 dark:hover:border-cyan-400/50 transition-colors cursor-pointer">
            <Github size={12} /> Code
          </a>
          <button onClick={onOpen} type="button"
            className="ml-auto text-xs text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors cursor-pointer font-bold">
            More →
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/* ============================================================
   Compact horizontal card
   ============================================================ */
function CompactCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group w-full flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-surface border border-border shadow-sm hover:border-cyan-500/50 dark:hover:border-cyan-400/40 text-left transition-colors duration-200 cursor-pointer"
      aria-label={`View details for ${project.title}`}
    >
      <div className="w-16 sm:w-24 shrink-0 aspect-[4/3] rounded-lg overflow-hidden bg-black/40 border border-border">
        <img src={project.image} alt="" loading="lazy" decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 mb-0.5">
          <h3 className="text-sm sm:text-base font-bold font-display text-slate-950 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors truncate">
            {project.title}
          </h3>
          <span className="font-mono text-[10px] sm:text-[11px] font-bold text-slate-600 dark:text-slate-300 shrink-0">{project.year}</span>
        </div>
        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 leading-snug line-clamp-1 mb-1">{project.subtitle}</p>
        <div className="flex gap-1.5 font-mono text-[10px] sm:text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
          {project.tech.slice(0, 3).map((t, i) => (
            <span key={t}>{i > 0 ? "· " : ""}{t}</span>
          ))}
        </div>
      </div>
      <ArrowUpRight size={15} className="text-slate-500 dark:text-slate-400 group-hover:text-cyan-700 dark:group-hover:text-cyan-400 transition-colors shrink-0 md:opacity-0 md:group-hover:opacity-100" />
    </motion.button>
  );
}

/* ============================================================
   Section
   ============================================================ */
export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-16 sm:py-20 lg:py-24 relative overflow-hidden">
      <SectionGlow variant="cyan-bl" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          number="03"
          eyebrow="Selected Work"
          title="Seven products,"
          titleAccent="built end-to-end"
          align="left"
          lead="Full-stack applications with live sites and open source — from a real estate marketplace to a real-time collaboration platform."
        />

        {/* Large cards — 1 on mobile, 2 on tablet, 3 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-5">
          {largeProjects.map((p, i) => (
            <LargeCard key={p.id} project={p} index={i} onOpen={() => setSelected(p)} />
          ))}
        </div>

        {/* Compact cards — 1 on mobile, 2 on tablet+ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
          {compactProjects.map((p, i) => (
            <CompactCard key={p.id} project={p} index={i} onOpen={() => setSelected(p)} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
