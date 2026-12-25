import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { AnimatePresence, LazyMotion, domAnimation, MotionConfig } from "motion/react";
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
          <AnimatedRoutes />
        </BrowserRouter>
      </MotionConfig>
    </LazyMotion>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <PageTransition key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<RootLayout />}>
            <Route index element={<PortfolioPage />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            <Route path="home" element={<PortfolioPage />} />
            <Route
              path="projects"
              element={
                <Suspense fallback={<PageFallback />}>
                  <ProjectsPage />
                </Suspense>
              }
            />
          </Route>
          <Route
            path="resume"
            element={
              <Suspense fallback={<PageFallback />}>
                <ResumePage />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </PageTransition>
    </AnimatePresence>
  );
}
