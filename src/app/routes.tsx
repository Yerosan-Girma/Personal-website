import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { PortfolioPage } from "./pages/PortfolioPage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: PortfolioPage },
      { path: "portfolio", Component: PortfolioPage },
      { path: "home", Component: PortfolioPage },
      { path: "projects", Component: ProjectsPage },
    ],
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
]);
