import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { usePWAInstall } from "../../hooks/usePWAInstall";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import { useAnyModalOpen } from "../../utils/modalLock";
import { apple, InstallInstructions } from "./InstallInstructions";

export function InstallBanner() {
  const { state, install } = usePWAInstall();
  const online = useOnlineStatus();
  const modal = useAnyModalOpen();
  const [visible, setVisible] = useState(false);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    if (state === "busy" || state === "hidden") {
      setVisible(false);
      return;
    }
    try {
      if (sessionStorage.getItem("install-dismissed")) return;
    } catch { /* Use component state when storage is unavailable. */ }
    if (!apple && state !== "ready") return;
    const timer = window.setTimeout(() => setVisible(true), 1400);
    return () => window.clearTimeout(timer);
  }, [state]);

  // Show install modal immediately if URL has ?install=true (only if not already installed)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("install") === "true" && state !== "hidden") {
      setHelp(true);
      // Clean URL without reloading
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, [state]);

  // If already installed, don't show anything
  if (state === "hidden") return null;

  function dismiss() {
    setVisible(false);
    try { sessionStorage.setItem("install-dismissed", "1"); } catch { /* Optional. */ }
  }

  if (help) return <InstallInstructions onClose={() => setHelp(false)} />;
  if (!visible || !online || modal || state === "busy") return null;
  return (
    <aside aria-label="Install portfolio" className="install-banner fixed z-30 bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2 rounded-full border border-primary/30 bg-surface/95 backdrop-blur-sm px-3 py-2 shadow-lg print:hidden">
      <img src="/icons/icon-192x192.png" alt="" className="size-7 rounded-lg" />
      <span className="text-xs font-medium text-foreground">Install App</span>
      <button type="button" className="btn-primary px-2.5 py-1 text-xs h-7 rounded-full" onClick={() => {
        dismiss();
        void install(() => setHelp(true));
      }}>
        {apple ? "How" : "Install"}
      </button>
      <button type="button" aria-label="Dismiss install suggestion" onClick={dismiss}
        className="grid size-7 place-items-center rounded-full text-ink-secondary hover:bg-surface-raised cursor-pointer">
        <X size={14} />
      </button>
    </aside>
  );
}
