/**
 * Centralized resume data
 * Single source of truth for both website resume and PDF generation
 */
import type { ResumeData } from "../types/resume.types";

export const resumeData: ResumeData = {
  personal: {
    fullName: "Yerosan Girma",
    professionalTitle: "Full-Stack Developer | Software Engineering Student",
    location: "Ethiopia",
    email: "yerosang463@gmail.com",
    github: "https://github.com/Yerosan-Girma",
    linkedin: "https://www.linkedin.com/in/yerosan-girma-30005b37a",
    portfolio: "https://yerosan-girma-3599.vercel.app",
  },

  summary:
    "Full-Stack Developer and 4th-year Software Engineering student at Haramaya University with hands-on experience building responsive web applications, RESTful APIs, real-time communication systems, and database-driven platforms. Skilled in React, TypeScript, Node.js, Express.js, MySQL, and PostgreSQL. Passionate about solving real-world problems through scalable, accessible, and user-centered software solutions.",

  skills: [
    {
      category: "Programming Languages",
      skills: ["JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"],
    },
    {
      category: "Frontend Development",
      skills: ["React.js", "Vite", "Tailwind CSS", "Motion (Framer Motion)", "Responsive UI"],
    },
    {
      category: "Backend Development",
      skills: ["Node.js", "Express.js", "REST APIs", "WebSockets", "Socket.IO"],
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "TiDB"],
    },
    {
      category: "ORM and Database Tools",
      skills: ["Prisma", "Mongoose", "Sequelize"],
    },
    {
      category: "Authentication",
      skills: ["JWT", "Google OAuth", "Passport.js", "Argon2id"],
    },
    {
      category: "Real-Time Technologies",
      skills: ["Socket.IO", "WebRTC"],
    },
    {
      category: "Cloud and Deployment",
      skills: ["Vercel", "Render", "Neon", "Docker"],
    },
    {
      category: "Development Tools",
      skills: ["Git", "GitHub", "VS Code", "Postman"],
    },
    {
      category: "Testing",
      skills: ["Playwright"],
    },
    {
      category: "Currently Learning",
      skills: ["Advanced TypeScript Patterns", "Microservices Architecture"],
    },
  ],

  experience: [
    {
      position: "Full-Stack Development Trainee",
      organization: "WabiSkills",
      location: "Intensive Program",
      period: "2024",
      description:
        "Six-month full-stack development bootcamp covering modern web technologies, production deployment workflows, agile collaboration, and building full-stack applications with the MERN stack.",
      achievements: [
        "Built React application structures with state management patterns",
        "Implemented Express.js middleware pipelines, controllers, and error-handling architecture",
        "Designed MongoDB document models with schema validation and indexing",
        "Deployed applications to Vercel and Render with continuous delivery",
      ],
      technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      type: "training",
    },
    {
      position: "Independent Full-Stack Development",
      organization: "Personal and Academic Projects",
      location: "Freelance",
      period: "2023 – Present",
      description:
        "Developed 7+ full-stack web applications across real estate, e-commerce, education, fintech, and collaboration domains. Implemented real-time features, payment processing, and production-ready deployments.",
      achievements: [
        "Developed multi-tenant platforms with role-based access control",
        "Implemented real-time features using Socket.IO for chat and collaboration",
        "Integrated payment processing with Stripe for e-commerce platforms",
        "Deployed applications to Vercel and Render with CI/CD workflows",
      ],
      technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "MongoDB"],
      type: "freelance",
    },
  ],

  projects: [
    {
      title: "Digital Equb (ዲጂታል እቁብ)",
      description:
        "Web application for managing Ethiopian rotating savings groups with contribution ledgers, round schedules, payout tracking, and coordinator workspaces.",
      technologies: ["JavaScript", "HTML5", "CSS3", "Node.js", "Express", "MongoDB"],
      achievements: [
        "Created group management workflows for round contributions and payout scheduling",
        "Implemented payment reference logs and coordinator access control",
        "Built responsive interface for tracking rotating round schedules and recorded payouts",
      ],
      liveDemo: "https://digitaequb.onrender.com/",
      github: "https://github.com/Yerosan-Girma/Digital-equb",
      year: "2024",
    },
    {
      title: "TeamFlow",
      description:
        "Multi-tenant collaboration platform with real-time Kanban boards, role-based permissions, milestone calendars, and live activity streams.",
      technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Socket.IO"],
      achievements: [
        "Implemented isolated workspaces for teams and their project data",
        "Built real-time drag-and-drop Kanban boards powered by Socket.IO",
        "Designed platform, workspace, and project-level roles and permissions",
        "Implemented Argon2id password hashing, JWT access tokens, and rotating refresh tokens",
      ],
      liveDemo: "https://project-management-tool-peach-xi.vercel.app/",
      github: "https://github.com/Yerosan-Girma/project-management-tools",
      year: "2026",
    },
    {
      title: "WabiSeminar Live",
      description:
        "Browser-based seminar and meeting platform with audio/video calls, room-based text chat, participant presence, and persistent room records.",
      technologies: ["React", "Vite", "Socket.IO", "Node.js", "Express", "MySQL", "Sequelize", "JWT", "Google OAuth"],
      achievements: [
        "Implemented room-based meeting platform with unique room ID system",
        "Built real-time audio/video with camera and microphone controls",
        "Created in-room text chat with messages persisted per seminar room",
        "Implemented live participant presence with join and leave events",
      ],
      liveDemo: "https://wabiskills-seminar-1.onrender.com/",
      github: "https://github.com/Yerosan-Girma/Wabiskills-Seminar",
      year: "2024",
    },
    {
      title: "E-Learning Platform",
      description:
        "Online education platform for course delivery, progress tracking, resource libraries, graded quizzes, and automated completion certificates.",
      technologies: ["React", "Node.js", "Express", "PostgreSQL", "JavaScript", "HTML/CSS"],
      achievements: [
        "Built course and lesson management system with granular progress tracking",
        "Implemented interactive quizzes with automated scoring and instant feedback",
        "Created digital resources library for supplementary course materials",
        "Designed dynamic certificate generation upon verified course completion",
      ],
      liveDemo: "https://e-learning-three-phi.vercel.app/",
      github: "https://github.com/Yerosan-Girma/E-leraning",
      year: "2024",
    },
    {
      title: "Kiray Bet (ኪራይ ቤት)",
      description:
        "Ethiopian home rental marketplace connecting tenants, property owners, and brokers with map search, role-based dashboards, real-time messaging, and digital lease workflows.",
      technologies: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "WebSockets", "Tailwind CSS"],
      achievements: [
        "Implemented verified home and apartment listings with high-resolution photo galleries",
        "Built interactive map search and neighborhood exploration across Ethiopia",
        "Created role-based portals for Tenant discovery, Owner management, and Broker dashboards",
        "Implemented direct tenant-broker messaging and real-time inquiry handling",
      ],
      liveDemo: "https://kiray-bet-wine.vercel.app",
      github: "https://github.com/Yerosan-Girma/Kiray-bet",
      year: "2024",
    },
    {
      title: "MarketHub — E-Commerce",
      description:
        "Multi-vendor marketplace enabling sellers to manage storefronts, products, and orders, complete with catalog search, cart state, and Stripe checkout.",
      technologies: ["React", "Node.js", "Express", "MongoDB", "Context API", "Stripe"],
      achievements: [
        "Built multi-vendor architecture with dedicated seller management panels",
        "Implemented product catalog with dynamic price and category filters",
        "Integrated end-to-end payment processing with Stripe",
        "Created persistent cart state, customer wishlists, and order status lifecycle",
      ],
      liveDemo: "https://e-commerce-navy-mu-90.vercel.app/",
      github: "https://github.com/Yerosan-Girma/E-commerce",
      year: "2023",
    },
  ],

  education: [
    {
      degree: "Bachelor of Science in Software Engineering",
      institution: "Haramaya University",
      location: "Ethiopia",
      period: "2023 – Present",
      coursework: [
        "Data Structures and Algorithms",
        "Software Architecture",
        "Database Systems",
        "Computer Networks",
        "Distributed Systems",
      ],
      expectedGraduation: "2027",
    },
  ],

  certifications: [
    {
      title: "Programming Fundamentals Nanodegree",
      issuer: "Udacity (Part of Accenture)",
      date: "August 11, 2025",
      verificationUrl:
        "https://www.udacity.com/certificate/e/8db48284-61cc-11f0-b5f3-a3d9d500b06b",
      credentialType: "Verified Certificate of Nanodegree Program Completion",
    },
    {
      title: "Full-Stack Development Program",
      issuer: "Wabiskills · Yomtech Global's Educational Platform",
      date: "May, 2026",
      credentialType: "Certificate of Achievement — 6-month training program",
    },
    {
      title: "The Complete Web Developer Bootcamp",
      issuer: "Udemy",
      date: "2023",
      credentialType: "Course Completion Certificate",
    },
  ],

  languages: [
    { name: "Afaan Oromo", proficiency: "Native" },
    { name: "Amharic", proficiency: "Fluent" },
    { name: "English", proficiency: "Professional" },
  ],

  softSkills: [
    { name: "Problem-solving" },
    { name: "Team collaboration" },
    { name: "Communication" },
    { name: "Adaptability" },
    { name: "Critical thinking" },
    { name: "Time management" },
    { name: "Continuous learning" },
  ],

  availability: {
    openToInternships: true,
    openToFreelance: true,
    openToFullTime: true,
  },
};
