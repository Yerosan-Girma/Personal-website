import { useEffect } from "react";
import { WifiOff } from "lucide-react";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import { guardExternalLink } from "../../utils/externalLinks";

export function OfflineIndicator() {
  const online = useOnlineStatus();

  useEffect(() => {
    if (online) return;
    // Capture also covers links inside dialogs that stop click propagation.
    document.addEventListener("click", guardExternalLink, true);
    document.addEventListener("auxclick", guardExternalLink, true);
    return () => {
      document.removeEventListener("click", guardExternalLink, true);
      document.removeEventListener("auxclick", guardExternalLink, true);
    };
  }, [online]);

  if (online) return null;

  return (
    <div
      role="status"
      className="pointer-events-none fixed z-40 bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-1.5 text-sm text-foreground shadow-md print:hidden"
    >
      <WifiOff size={15} className="text-primary" aria-hidden="true" />
      <span className="font-semibold">Offline</span>
      <span className="max-sm:sr-only text-ink-secondary">External links need internet.</span>
    </div>
  );
}
