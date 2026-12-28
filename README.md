# Yerosan Girma — Personal Developer Portfolio

[![Live Portfolio — yerosan-girma-3599.vercel.app](https://img.shields.io/badge/Live%20Portfolio-yerosan--girma--3599.vercel.app-E66A30?style=for-the-badge&logo=vercel&logoColor=white&labelColor=20232A)](https://yerosan-girma-3599.vercel.app/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

A personal portfolio for **Yerosan Girma**, a 4th-year Software Engineering student at Haramaya University in Ethiopia. It presents selected full-stack projects, technical skills, education, and contact links.

---

## 🌟 Overview & Key Highlights

- **Aesthetic Direction:** Minimalist, editorial engineering aesthetic with high contrast, responsive typography, and subtle ambient lighting.
- **Dark & Light Modes:** Seamless theme switching with OS preference auto-detection and persistent storage.
- **Interactive Resume Modal:** Integrated, printable/downloadable Curriculum Vitae viewer (`window.print()` formatted for A4/Letter).
- **Selected Projects:** Project summaries, implementation notes, technologies, source links, and live sites where available:
  1. **Future Cafe** — Restaurant Menu & Table Reservation
  2. **Kiray Bet (ኪራይ ቤት)** — Ethiopian Home Rental Marketplace
  3. **E-Learning Platform** — Course Management & Automated Certification System
  4. **MarketHub** — Multi-Vendor E-Commerce Platform with Stripe
  5. **WabiSeminar Live** — Real-Time Seminar & Video Meeting Platform
  6. **Digital Equb (ዲጂታል እቁብ)** — Rotational Savings Fintech Platform
  7. **TeamFlow** — Project Management & Team Collaboration
- **Recruiter-Friendly Technical Skills:** Scannable, filterable skill directory across Frontend, Backend, Databases, and DevOps with real-time search.
- **GitHub:** A direct profile link and source links beside the relevant projects.
- **Contact Form:** Field validation, delivery state, and an email-client fallback when automated delivery is unavailable.
- **Navigation:** Native smooth scrolling, responsive menu, and active-section indicators.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend Framework** | React 18, React Router 7 |
| **Language & Tooling** | TypeScript, Vite 6 |
| **Styling & UI** | Tailwind CSS v4, Motion (Framer Motion), Lucide React |
| **Motion** | Motion for React with reduced-motion support |
| **Forms & Communication** | Web3Forms API, Direct Email Client Gateway |
| **Hosting & CI/CD** | Vercel, Render |

---

## 📁 Project Architecture

```text
├── public/
│   ├── favicon.svg          # Custom SVG monogram favicon
│   ├── robots.txt           # Search crawler directives
│   └── sitemap.xml          # XML sitemap for SEO indexation
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── image/       # Project screenshots and profile images
│   │   │   └── portfolio/
│   │   │       ├── About.tsx                 # Engineering background & principles
│   │   │       ├── Contact.tsx               # Direct channels & validated form
│   │   │       ├── CustomCursor.tsx          # Lag-follow cursor (fine pointers only)
│   │   │       ├── Experience.tsx            # Education, freelance & bootcamps
│   │   │       ├── Footer.tsx                # Navigation links & copyright
│   │   │       ├── githubData.ts             # Legacy GitHub data, not shown on the page
│   │   │       ├── GithubSection.tsx         # Direct GitHub profile link
│   │   │       ├── Hero.tsx                  # Introduction, roles & CTAs
│   │   │       ├── InteractiveBackground.tsx # Lightweight ambient particle mesh
│   │   │       ├── Navbar.tsx                # Glassmorphic header & mobile drawer
│   │   │       ├── Projects.tsx              # Flagship & project cards with case studies
│   │   │       ├── ResumeModal.tsx           # Printable CV viewer & PDF generator
│   │   │       ├── SectionHeader.tsx         # Standardized section headings
│   │   │       ├── Services.tsx              # Full-stack capabilities & workflow
│   │   │       ├── Skills.tsx                # Filterable categorized tech stack
│   │   │       └── ThemeToggle.tsx           # Dark/Light mode switch
│   │   ├── context/
│   │   │   └── ThemeContext.tsx              # Context provider with localStorage sync
│   │   ├── layouts/
│   │   │   └── RootLayout.tsx                # Base router layout outlet
│   │   ├── pages/
│   │   │   ├── NotFoundPage.tsx              # Custom 404 page
│   │   │   └── PortfolioPage.tsx             # Main single-page portfolio layout
│   │   ├── App.tsx                           # App root with ThemeProvider & Router
│   │   └── routes.tsx                        # Client-side router configuration
│   ├── styles/
│   │   ├── fonts.css                         # Inter, Plus Jakarta Sans, JetBrains Mono
│   │   ├── index.css                         # Main CSS entry point
│   │   ├── tailwind.css                      # Tailwind v4 configuration & theme tokens
│   │   └── theme.css                         # Color systems (Light & Dark)
│   ├── main.tsx                              # React DOM mount point
│   └── vite-env.d.ts                         # Environment variable type declarations
├── index.html                                # SEO metadata, JSON-LD schema & preconnects
├── package.json                              # Project dependencies & build scripts
├── tsconfig.json                             # TypeScript compiler configuration
├── vercel.json                               # Vercel SPA routing configuration
└── vite.config.mjs                           # Vite build config & vendor chunking
```

---

## 🔐 Environment Variables

The contact form uses Web3Forms or EmailJS. To configure your keys locally, create a `.env` file in the root directory:

```env
# Web3Forms Public Access Key
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key

# EmailJS Configuration (Optional Alternative)
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
```

> **Security Note:** Vite exposes variables prefixed with `VITE_` to the browser client. Never place private server secrets or database passwords in client `.env` files.

---

## 💻 Local Development

### 1. Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm** or **pnpm**

### 2. Installation

```bash
git clone https://github.com/Yerosan-Girma/Personal-website.git
cd Personal-website
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production

```bash
npm run build
```

The optimized static assets will be compiled into the `dist/` directory.

### 5. Quality Checks, Optimization Scripts & Preview

```bash
# Type-check & lint
npm run typecheck
npm run lint

# Preview the production dist/ build locally
npm run preview

# Analyze bundle chunks (outputs dist/bundle-stats.html)
ANALYZE=true npm run build

# Regenerate AVIF/WebP responsive images + blur placeholders into src/assets/optimized/
npm run optimize:images

# Re-extract static brand SVG path strings from simple-icons into src/app/data/techIconPaths.ts
npm run extract:icons
```

---

## 🎨 Modifying Design Tokens & Animations (v2 — Kinetic Obsidian Atelier)

### OKLCH Color System, Radii & Elevation (`src/styles/theme.css`)
- **Theme Palettes**: Light mode (*Architectural Bone Ivory*) lives in `:root`, and dark mode (*Deep Obsidian Slate*, default) lives in `.dark`. All foreground/primary pairs (`--foreground`, `--ink-secondary`, `--ink-muted`, `--primary`, `--accent-warm`, `--accent-emerald`) use `oklch(...)` values calibrated for WCAG AA contrast.
- **Tailwind v4 Mapping**: `@theme inline` maps CSS custom properties directly to Tailwind utilities (`bg-surface`, `text-ink-secondary`, `border-border-strong`, `font-editorial`, etc.).
- **Surface & Portrait Framing**: Edit `.atelier-grid-bg` for background grid spacing (`64px`) or `.portrait-monolith` / `.portrait-monolith::after` to adjust the hero portrait aspect veil.

### Typography Scale & Fallbacks (`src/styles/fonts.css`)
- **Self-Hosted Latin WOFF2**: Display headings use `@fontsource-variable/space-grotesk`, editorial italics use `@fontsource/instrument-serif`, body copy uses `@fontsource-variable/plus-jakarta-sans`, and technical labels use `@fontsource-variable/jetbrains-mono` (zero render-blocking external font requests).
- **Zero-CLS Fallback Overrides**: Adjust `size-adjust`, `ascent-override`, and `descent-override` inside `Space Grotesk Fallback`, `Jakarta Fallback`, `Instrument Serif Fallback`, and `JetBrains Fallback` when changing fonts so web-font swaps avoid layout shift.

### Motion, Scroll & Reduced-Motion Controls
- **Global Reduced-Motion Compliance**: `src/app/pages/BelowFoldPortfolio.tsx` wraps below-the-fold sections in `<LazyMotion features={domAnimation}>` and `<MotionConfig reducedMotion="user">`. CSS animations (`.animate-marquee`, `.animate-marquee-reverse` in `src/styles/theme.css`) also respect `@media (prefers-reduced-motion: reduce)`.
- **Hero & Critical Path**: `src/app/components/portfolio/Hero.tsx` renders immediately (`opacity: 1`) without blocking preloaders. `vite.config.mjs` (`criticalHtmlPlugin`) inlines production CSS and injects `<link rel="preload">` tags for the hero AVIF portrait and display fonts.
- **Deferred Below-the-Fold Hydration**: `src/app/pages/PortfolioPage.tsx` mounts `BelowFoldPortfolio` immediately on first scroll, pointer, keyboard, or hash navigation (with an idle fallback timer).
- **Smooth Scrolling (`src/app/components/portfolio/SmoothScroll.tsx`)**: Dynamically imports `lenis` on first `wheel`, `touchmove`, or `keydown` interaction, skipping coarse pointers and `prefers-reduced-motion`.
- **Ambient Particle Field (`src/app/components/portfolio/AmbientField.tsx`)**: Renders the pointer-reactive 2D node network only on fine-pointer desktop screens (`>= 768px`, `hardwareConcurrency > 2`, motion enabled) after interaction or idle.
- **Interactive Micro-Physics**: Edit `strength` on `<Magnetic>` (`src/app/components/portfolio/Magnetic.tsx`) or adjust CSS timing tokens (`--ease-out-expo`, `--ease-smooth`) in `src/styles/theme.css`.

---

## Installable portfolio

Use Node 22 LTS and `npm ci`. Run `npm run dev` for local installation testing in a regular browser window on localhost. The development worker leaves source modules uncached for live editing. Run `npm run build` and `npm run preview` to test the complete offline cache and updates.

Choose **Install App** in the header or mobile menu. On iPhone and iPad, open the site in Safari, tap Share, choose Add to Home Screen, enable Open as Web App when offered and tap Add. The operating system controls the final installation and launch screen.

The build creates one manifest and one root service worker. Workbox stores the application shell, routes, responsive AVIF and WebP images, fonts, icons and public PDFs. The first visit needs an internet connection until installation finishes. Cached data may be evicted by the browser. Contact delivery and external sites require connectivity.

Edit `src/data/resumeData.ts` and the existing `ResumePDF.tsx` template to change the public CV. Vite generates `/Yerosan-Girma-Full-Stack-Developer-CV.pdf` on every build. Recreate the PNG icons from the branding with `node scripts/generate-pwa-icons.mjs`.

## 🚀 Deployment (Vercel)

The `vercel.json` file includes an SPA rewrite rule for Vercel:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Steps to Deploy:

1. Import the repository into your Vercel Dashboard.
2. Verify project build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
3. Add the environment variables:
   - `VITE_WEB3FORMS_ACCESS_KEY`
4. Create a preview deployment. Keep the current SPA rewrite and static headers in `vercel.json`. Verify the HTTPS preview serves `/sw.js` as JavaScript, `/manifest.webmanifest` as manifest JSON and the CV as PDF. Check for revalidation on each. Confirm `/resume` and `/projects` work on refresh.
5. In Chrome DevTools, check Application → Manifest and Service Workers. Wait for the worker to activate, disconnect and reload the portfolio. Check the CV download and disabled contact form. Reconnect before testing updates.
6. After approval, deploy to the existing production domain. To test updates, keep a tab open and publish a second build on the same origin. Reload or return to the tab after a minute. The app also checks hourly while visible. **Later** leaves the current version running. **Update Now** activates the waiting worker and reloads controlled windows. Closing all windows also lets a waiting version activate.

---

## 📬 Contact & Connect

- **Portfolio owner:** Yerosan Girma
- **Email:** [yerosang463@gmail.com](mailto:yerosang463@gmail.com)
- **LinkedIn:** [linkedin.com/in/yerosan-girma-30005b37a](https://www.linkedin.com/in/yerosan-girma-30005b37a)
- **GitHub:** [github.com/Yerosan-Girma](https://github.com/Yerosan-Girma)
- **Location:** Ethiopia
