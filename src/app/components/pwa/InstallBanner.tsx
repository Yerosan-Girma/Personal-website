import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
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

  function dismiss() {
    setVisible(false);
    try { sessionStorage.setItem("install-dismissed", "1"); } catch { /* Optional. */ }
  }

  if (help) return <InstallInstructions onClose={() => setHelp(false)} />;
  if (!visible || !online || modal || state === "hidden" || state === "busy") return null;
  return (
    <aside aria-label="Install portfolio" className="install-banner fixed z-30 inset-x-3 sm:left-auto sm:right-6 sm:w-[22rem] bottom-[max(1rem,env(safe-area-inset-bottom))] flex items-center gap-2 rounded-2xl border border-primary/30 bg-surface p-2 shadow-[0_8px_30px_rgb(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.05)] print:hidden">
      <img src="/icons/icon-192x192.png" alt="" className="size-11 rounded-xl shadow-sm" />
      <div className="flex-1 min-w-0 leading-tight">
        <p className="font-semibold text-sm">Yerosan Girma</p>
        <p className="text-xs text-ink-secondary mt-1">Install for offline access</p>
      </div>
      <button type="button" className="btn-primary px-3 text-sm h-11" onClick={() => {
        dismiss();
        void install(() => setHelp(true));
      }}>
        <Download size={15} aria-hidden="true" className="hidden min-[365px]:block" />
        {apple ? "How to install" : "Install"}
      </button>
      <button type="button" aria-label="Dismiss install suggestion" onClick={dismiss}
        className="grid size-11 place-items-center rounded-full text-ink-secondary hover:bg-surface-raised cursor-pointer">
        <X size={18} />
      </button>
    </aside>
  );
}
