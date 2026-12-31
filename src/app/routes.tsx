import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { LazyMotion, domAnimation, MotionConfig } from "motion/react";
import { RouteSeo } from "./components/RouteSeo";
import { RootLayout } from "./layouts/RootLayout";
import { PortfolioPage } from "./pages/PortfolioPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PageTransition } from "./components/portfolio/PageTransition";

const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ResumePage = lazy(() => import("./pages/ResumePage"));

function PageFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        Loading…
      </span>
    </div>
  );
}

export function AppRoutes() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <RouteSeo />
          <Suspense fallback={<PageFallback />}>
            <PageTransition />
            <Routes>
              <Route path="/" element={<RootLayout />}>
                <Route index element={<PortfolioPage />} />
                <Route path="portfolio" element={<PortfolioPage />} />
                <Route path="home" element={<PortfolioPage />} />
                <Route path="projects" element={<ProjectsPage />} />
              </Route>
              <Route path="resume" element={<ResumePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  );
}
