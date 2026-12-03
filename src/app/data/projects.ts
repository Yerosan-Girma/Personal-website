import eLearnImage from "../components/image/e-learn.jpg";
import kirayBetHero from "../components/image/kiray-bet-hero.jpg";
import kirayBetListings from "../components/image/kiray-bet-listings.jpg";
import kirayBetFeatures from "../components/image/kiray-bet-features.jpg";
import ecommerceImage from "../components/image/ecommerce.jpg";
import equbImage from "../components/image/equb.jpg";
import chatImage from "../components/image/chat.jpg";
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
    github: "https://github.com/Yerosan-Girma/haven-cafe",
  },
];

// Top 3 featured projects shown on home; last 4 shown on /projects via "View More Projects"
export const featuredProjects = projects.slice(0, 3);
export const moreProjects = projects.slice(3);
