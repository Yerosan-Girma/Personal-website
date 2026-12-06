import eLearnImage from "../components/image/e-learn.jpg";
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
    github: "https://github.com/Yerosan-Girma/haven-cafe",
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
    categoryLabel: "Video Seminar & Collaboration",
    domainUrl: "wabiskills-seminar-1.onrender.com",
    title: "WabiSeminar Live",
    subtitle: "Real-Time Seminar & Video Meeting Platform",
    year: "2024",
    problem: "Remote seminars need a simple way to meet and communicate in a browser.",
    solution: "Built a room-based meeting app with real-time audio and video, in-room messaging, and participant presence.",
    description: "A browser-based seminar and meeting platform with audio/video calls, real-time chat, participant presence, and persistent room and message records.",
    tech: ["React", "Vite", "Tailwind CSS", "Socket.IO Client", "Node.js", "Express.js", "Socket.IO", "Sequelize", "JWT", "Passport.js", "Google OAuth", "MySQL"],
    features: [
      "Create a room or join a session by its unique room ID",
      "Real-time audio/video with camera and microphone controls",
      "In-room text chat with messages associated with rooms",
      "Live participant presence with join and leave events",
      "Email/password registration and Google OAuth sign-in",
    ],
    architectureNotes: "React and Vite frontend with an Express and Socket.IO backend. Sequelize stores room, user, and message records in a MySQL-compatible database; JWT and Passport Google OAuth support authentication.",
    image: wabiLiveHero,
    screenshots: [wabiLiveHero, wabiLiveAuth],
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
    problem: "This project digitizes rotating savings group records and payout scheduling.",
    solution: "Built group management flows for contributions, rotating payout rounds, and payment status tracking.",
    description: "A web application for managing Ethiopian rotating savings groups, with contribution records, payout rounds, member details, and payment status.",
    tech: ["JavaScript", "HTML5", "CSS3", "Node.js", "Express.js", "MongoDB"],
    features: [
      "Create a group or browse open groups with contribution, schedule, and member-limit details",
      "Review contribution status and payment references by round",
      "Follow round schedules and recorded payouts alongside group activity",
      "Coordinator workspace with role-based access",
    ],
    architectureNotes: "The group workspace presents round schedules, contribution status, payment references, and payout records for members and coordinators.",
    image: equbLiveHero,
    screenshots: [equbLiveHero, equbLiveFeatures, equbLiveHowItWorks],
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
    demo: "https://project-management-tool-peach-xi.vercel.app/",
    github: "https://github.com/Yerosan-Girma/project-management-tools",
  },
];

// Top 3 featured projects shown on home; last 4 shown on /projects via "View More Projects"
export const featuredProjects = projects.slice(0, 3);
export const moreProjects = projects.slice(3);
