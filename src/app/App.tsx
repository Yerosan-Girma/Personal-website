import { AppRoutes } from "./routes";
import { OfflineIndicator } from "./components/pwa/OfflineIndicator";
import { InstallBanner } from "./components/pwa/InstallBanner";
import { UpdateNotification } from "./components/pwa/UpdateNotification";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastViewport } from "./components/portfolio/Toast";

export default function App() {
  return (
    <ThemeProvider>
      <AppRoutes />
      <OfflineIndicator />
      <UpdateNotification />
      <InstallBanner />
      <ToastViewport />
    </ThemeProvider>
  );
}
