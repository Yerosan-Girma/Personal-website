import { Download } from "lucide-react";
import { usePWAInstall } from "../../hooks/usePWAInstall";

export function InstallAppButton({ onHelp }: { onHelp: () => void }) {
  const { state, install } = usePWAInstall();
  if (state === "hidden") return null;
  return (
    <button
      type="button"
      disabled={state === "busy"}
      onClick={() => void install(onHelp)}
      className="install-app flex items-center justify-center gap-2 rounded-full border border-border-strong bg-surface-raised/80 text-sm font-semibold min-h-12 lg:min-h-9 lg:px-3 lg:text-xs cursor-pointer hover:border-primary hover:text-primary motion-safe:transition motion-safe:active:scale-95 whitespace-nowrap"
      title="Install this portfolio app for offline access"
    >
      <Download size={15} className="text-primary" aria-hidden="true" /> Install App
    </button>
  );
}
