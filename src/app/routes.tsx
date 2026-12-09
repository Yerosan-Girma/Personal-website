import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { PortfolioPage } from "./pages/PortfolioPage";
import { NotFoundPage } from "./pages/NotFoundPage";

const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));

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
    <BrowserRouter>
      <Routes>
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
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
