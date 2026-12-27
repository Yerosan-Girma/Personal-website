import { useEffect, useRef } from "react";
import { Download, Share, PlusSquare, X } from "lucide-react";
import { usePWAInstall } from "../../hooks/usePWAInstall";

export const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export function InstallInstructions({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { state, install } = usePWAInstall();
  useEffect(() => {
    if (state === "hidden") onClose();
  }, [state, onClose]);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="install-heading"
      className="m-auto w-[calc(100%-2rem)] max-w-md max-h-[85dvh] overflow-y-auto overscroll-contain rounded-3xl border border-border-strong bg-surface text-foreground p-5 sm:p-7 backdrop:bg-black/65 motion-safe:transition-opacity motion-safe:starting:opacity-0">
      <div className="flex items-center justify-between">
        <Download className="text-primary" aria-hidden="true" />
        <button type="button" aria-label="Close installation instructions" onClick={() => dialog.current?.close()}
          className="grid size-11 place-items-center cursor-pointer rounded-full hover:bg-surface-raised"><X size={20} /></button>
      </div>
      <h2 id="install-heading" className="text-2xl font-bold mt-2">Install My Portfolio</h2>
      <p className="text-ink-secondary mt-3">Keep my portfolio on your home screen for quick access.</p>
      {state === "ready" || state === "busy" ? (
        <button type="button" className="btn-primary w-full mt-5" disabled={state === "busy"}
          onClick={() => void install(() => {})}>Install App</button>
      ) : apple ? (
        <ol className="list-decimal pl-6 marker:text-primary mt-5 space-y-3">
          <li>Open this website in Safari.</li>
          <li>Tap the <Share className="inline text-primary" size={18} aria-hidden="true" /> Share icon.</li>
          <li>Select <PlusSquare className="inline text-primary" size={18} aria-hidden="true" /> Add to Home Screen.</li>
          <li>Enable Open as Web App if available.</li>
          <li>Tap Add.</li>
        </ol>
      ) : !window.isSecureContext ? (
        <p className="mt-5">Open the HTTPS version of this site to install it. On the development computer you can also use localhost.</p>
      ) : /Chrome\//.test(navigator.userAgent) && !/Edg|Android/.test(navigator.userAgent) ? (
        <p className="mt-5">Chrome hasn’t offered installation yet. Use a regular window and look for the install icon in the address bar. You can also open <strong>⋮ → Cast, save, and share → Install page as app</strong>.</p>
      ) : (
        <p className="mt-5">Open your browser menu and choose <strong>Install app</strong>, <strong>Add to Home screen</strong> or <strong>Add to Dock</strong>. If these options are missing, open this site in Chrome or Edge.</p>
      )}
    </dialog>
  );
}
