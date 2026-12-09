import { AppRoutes } from "./routes";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastViewport } from "./components/portfolio/Toast";

export default function App() {
  return (
    <ThemeProvider>
      <AppRoutes />
      <ToastViewport />
    </ThemeProvider>
  );
}
