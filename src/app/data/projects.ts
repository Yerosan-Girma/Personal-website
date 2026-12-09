import eLearnImage from "../components/image/e-learn.jpg";
import eLearnCoursesImage from "../components/image/e-learn-courses.jpg";
import eLearnCertificateImage from "../components/image/e-learn-certificate.jpg";
import kirayBetHero from "../components/image/kiray-bet-hero.jpg";
import kirayBetListings from "../components/image/kiray-bet-listings.jpg";
import kirayBetFeatures from "../components/image/kiray-bet-features.jpg";
import ecommerceImage from "../components/image/ecommerce.jpg";
import equbLiveHero from "../components/image/equb-live-hero.jpg";
import equbLiveFeatures from "../components/image/equb-live-features.jpg";
import equbLiveHowItWorks from "../components/image/equb-live-how-it-works.jpg";
import wabiLiveHero from "../components/image/wabi-live-hero.jpg";
import wabiLiveAuth from "../components/image/wabi-live-auth.jpg";
import cafeImage from "../components/image/cafe.jpg";
import cafeMenuImage from "../components/image/cafe-menu.jpg";
import cafeReservationImage from "../components/image/cafe-reservation.jpg";
import teamflowBoard from "../components/image/teamflow-board.png";
import teamflowDashboard from "../components/image/teamflow-dashboard.png";
import teamflowMyTasks from "../components/image/teamflow-mytasks.png";
import teamflowCalendar from "../components/image/teamflow-calendar.png";
import teamflowTeam from "../components/image/teamflow-team.png";

export interface Project {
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
  screenshotLabels?: string[];
  imageFit?: "cover" | "contain";
  demo?: string;
  github: string;
}

export const projects: Project[] = [
  {
    id: 6,
    categoryLabel: "Hospitality & Dining",
    domainUrl: "haven-cafe-five.vercel.app",
    title: "Future Cafe",
    subtitle: "Modern Restaurant & Reservation Portal",
    year: "2024",
    problem:
      "Diners need a fast way to browse seasonal menus, check dietary notes, and request table reservations without calling ahead.",
    solution:
      "Built a responsive hospitality portal combining a categorized menu explorer, table booking workflow, operating hours, and direct inquiry channels.",
    description:
      "A restaurant web platform with categorized food and beverage menus, dietary indicators, an online table reservation flow, and location details.",
    tech: ["React", "JavaScript", "Tailwind CSS", "HTML5", "Responsive UI"],
    features: [
      "Categorized food & beverage menu with pricing and dietary indicators",
      "Table reservation request engine with date, time, and seating selection",
      "Interactive location details, operating hours, and contact channels",
      "Responsive typography and fluid mobile navigation",
    ],
    architectureNotes:
      "Component-driven React UI with utility-first Tailwind CSS layouts engineered for smooth responsiveness from mobile to desktop.",
    image: cafeImage,
    screenshots: [cafeImage, cafeMenuImage, cafeReservationImage],
    screenshotLabels: ["Landing", "Menu", "Reservations"],
    demo: "https://haven-cafe-five.vercel.app",
    github: "https://github.com/Yerosan-Girma/haven-cafe",
  },
  {
    id: 1,
    categoryLabel: "Real Estate Marketplace",
    domainUrl: "kiray-bet-wine.vercel.app",
    title: "Kiray Bet (ኪራይ ቤት)",
    subtitle: "Ethiopian Home Rental Marketplace",
    year: "2024",
    problem:
      "Finding and comparing rentals across cities can be fragmented when listings, broker verification, and lease steps live across disconnected channels.",
    solution:
      "Created a full-stack rental marketplace uniting property search, neighborhood filtering, role-based dashboards, real-time inquiries, and lease workflows.",
    description:
      "A home rental marketplace connecting tenants, property owners, and brokers across Ethiopia with map discovery, direct messaging, and lease documents.",
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "WebSockets",
      "Tailwind CSS",
    ],
    features: [
      "Verified home & apartment listings with high-resolution photo galleries",
      "Interactive map search and neighborhood exploration across Ethiopia",
      "Role-based portals: Tenant discovery, Owner management, and Broker dashboards",
      "Direct tenant-broker messaging and real-time inquiry handling",
      "Admin approval workflows for broker credentials and property validation",
      "Digital lease generation and transparent rental terms",
    ],
    architectureNotes:
      "React and TypeScript frontend paired with an Express API, MongoDB property store, and WebSocket channels for real-time messaging.",
    image: kirayBetHero,
    screenshots: [kirayBetHero, kirayBetListings, kirayBetFeatures],
    screenshotLabels: ["Home & Search", "Listings", "Featured Homes"],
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
    problem:
      "Learners and instructors benefit when structured lessons, resource libraries, graded quizzes, and completion certificates live inside one platform.",
    solution:
      "Built structured course and lesson flows, role-based portals for instructors and students, automated quiz scoring, and PDF certificate generation.",
    description:
      "An online education platform for course delivery, progress tracking, resource libraries, graded quizzes, and automated completion certificates.",
    tech: ["React", "Node.js", "Express.js", "PostgreSQL", "JavaScript", "HTML/CSS"],
    features: [
      "Course and lesson management system with granular progress tracking",
      "Interactive quizzes with automated scoring and instant feedback",
      "Digital resources library for supplementary course materials",
      "Dynamic certificate generation upon verified course completion",
      "Role-based permissions for Admin, Instructor, and Student views",
    ],
    architectureNotes:
      "PostgreSQL relational schema tracking user roles, course enrollments, lesson progress milestones, and assessment results.",
    image: eLearnImage,
    screenshots: [eLearnImage, eLearnCoursesImage, eLearnCertificateImage],
    screenshotLabels: ["Overview", "Course Catalog", "Certification"],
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
    problem:
      "Independent sellers need unified storefront management, inventory controls, checkout, and order tracking inside one marketplace.",
    solution:
      "Built vendor storefronts, inventory panels, category search, shopping cart state management, and Stripe checkout integration.",
    description:
      "A multi-vendor marketplace enabling sellers to manage storefronts, products, and orders, complete with catalog search, cart state, and Stripe checkout.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Context API", "Stripe"],
    features: [
      "Multi-vendor architecture with dedicated seller management panels",
      "Product catalog with dynamic price and category filters",
      "End-to-end payment processing integration with Stripe",
      "Persistent cart state, customer wishlists, and order status lifecycle",
    ],
    architectureNotes:
      "Product models separate seller inventory from customer cart data, while Stripe webhooks synchronize payment and order status.",
    image: ecommerceImage,
    screenshots: [ecommerceImage],
    screenshotLabels: ["Storefront"],
    demo: "https://e-commerce-navy-mu-90.vercel.app/",
    github: "https://github.com/Yerosan-Girma/E-commerce",
  },
  {
    id: 4,
    categoryLabel: "Video Seminar & Collaboration",
    domainUrl: "wabiskills-seminar-1.onrender.com",
    title: "WabiSeminar Live",
    subtitle: "Real-Time Seminar & Video Meeting Platform",
    year: "2024",
    problem:
      "Remote seminars need a direct browser experience for live rooms, audio/video communication, and persistent session chat.",
    solution:
      "Built a room-based meeting platform with real-time audio/video controls, Socket.IO room chat, participant presence, and OAuth login.",
    description:
      "A browser-based seminar and meeting platform with audio/video calls, real-time chat, participant presence, and persistent room records.",
    tech: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Socket.IO Client",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "Sequelize",
      "JWT",
      "Passport.js",
      "Google OAuth",
      "MySQL",
    ],
    features: [
      "Create a room or join a session by its unique room ID",
      "Real-time audio/video with camera and microphone controls",
      "In-room text chat with messages persisted per seminar room",
      "Live participant presence with join and leave events",
      "Email/password registration and Google OAuth sign-in",
    ],
    architectureNotes:
      "React and Vite frontend paired with Express, Socket.IO, and Sequelize/MySQL storage, secured via JWT and Passport Google OAuth.",
    image: wabiLiveHero,
    screenshots: [wabiLiveHero, wabiLiveAuth],
    screenshotLabels: ["Seminar Room", "Authentication"],
    demo: "https://wabiskills-seminar-1.onrender.com/",
    github: "https://github.com/Yerosan-Girma/Wabiskills-Seminar",
  },
  {
    id: 5,
    categoryLabel: "Digital Fintech / ROSCA",
    domainUrl: "digitaequb.onrender.com",
    title: "Digital Equb (ዲጂታል እቁብ)",
    subtitle: "Traditional Rotational Savings Platform",
    year: "2024",
    problem:
      "Rotating savings groups need transparent contribution ledgers, round schedules, and payout tracking across members.",
    solution:
      "Built group management workflows for round contributions, payout scheduling, payment reference logs, and coordinator access.",
    description:
      "A web application for managing Ethiopian rotating savings groups with contribution records, payout rounds, member rosters, and payment tracking.",
    tech: ["JavaScript", "HTML5", "CSS3", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Create or browse open savings groups with schedule and member details",
      "Review contribution status and payment references by round",
      "Track rotating round schedules and recorded payouts alongside activity",
      "Coordinator workspace with role-based access control",
    ],
    architectureNotes:
      "Group workspaces organize round schedules, contribution status, payment references, and payout logs for members and coordinators.",
    image: equbLiveHero,
    screenshots: [equbLiveHero, equbLiveFeatures, equbLiveHowItWorks],
    screenshotLabels: ["Overview", "Features", "How It Works"],
    demo: "https://digitaequb.onrender.com/",
    github: "https://github.com/Yerosan-Girma/Digital-equb",
  },
  {
    id: 7,
    categoryLabel: "Project Management & Collaboration",
    domainUrl: "project-management-tool-peach-xi.vercel.app",
    title: "TeamFlow",
    subtitle: "Project Management & Team Collaboration Platform",
    year: "2026",
    problem:
      "Team task tracking, milestone scheduling, and project discussions work best when unified inside one real-time workspace.",
    solution:
      "Built a multi-tenant collaboration platform with real-time Kanban boards, granular role permissions, milestone calendars, and Socket.IO updates.",
    description:
      "A full-stack project management platform with team workspaces, Kanban boards, role-based permissions, calendars, personal task queues, and live activity.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Socket.IO",
      "Tailwind CSS",
    ],
    features: [
      "Isolated workspaces for teams and their project data",
      "Real-time drag-and-drop Kanban boards powered by Socket.IO",
      "Platform, workspace, and project-level roles and permissions",
      "Argon2id password hashing, JWT access tokens, and rotating refresh tokens",
      "Milestone calendar and unified personal 'My Tasks' queue",
      "Threaded task comments and live activity streams",
    ],
    architectureNotes:
      "React + TypeScript frontend with Express, PostgreSQL/Prisma, Socket.IO broadcasts, Argon2id hashing, and rotating JWT refresh tokens.",
    image: teamflowBoard,
    screenshots: [
      teamflowBoard,
      teamflowDashboard,
      teamflowMyTasks,
      teamflowCalendar,
      teamflowTeam,
    ],
    screenshotLabels: ["Kanban Board", "Dashboard", "My Tasks", "Calendar", "Team"],
    imageFit: "contain",
    demo: "https://project-management-tool-peach-xi.vercel.app/",
    github: "https://github.com/Yerosan-Girma/project-management-tools",
  },
];

// Top 3 featured projects shown on home; last 4 shown on /projects via "View More Projects"
export const featuredProjects = projects.slice(0, 3);
export const moreProjects = projects.slice(3);
