import { useEffect, useRef, useState } from "react";
import { Download, Share, PlusSquare, X, Link as LinkIcon, Check } from "lucide-react";
import { usePWAInstall } from "../../hooks/usePWAInstall";

export const apple = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export function InstallInstructions({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { state, install } = usePWAInstall();
  const [copied, setCopied] = useState(false);
  const isInstalled = state === "hidden";
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  async function handleShare() {
    const baseUrl = window.location.origin + window.location.pathname;
    const installUrl = baseUrl + "?install=true";
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Install Yerosan Girma Portfolio",
          text: "Install this portfolio app for offline access",
          url: installUrl,
        });
      } catch {
        // User cancelled or share failed
      }
    } else {
      await navigator.clipboard.writeText(installUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="install-heading"
      className="m-auto w-[calc(100%-2rem)] max-w-md max-h-[85dvh] overflow-y-auto overscroll-contain rounded-3xl border border-border-strong bg-surface text-foreground p-5 sm:p-7 backdrop:bg-black/65 motion-safe:transition-opacity motion-safe:starting:opacity-0">
      <div className="flex items-center justify-between">
        <Download className="text-primary" aria-hidden="true" />
        <button type="button" aria-label="Close installation instructions" onClick={() => dialog.current?.close()}
          className="grid size-11 place-items-center cursor-pointer rounded-full hover:bg-surface-raised"><X size={20} /></button>
      </div>

      <div className="flex items-center gap-4 mt-4">
        <img src="/icons/icon-192x192.png" alt="" className="size-16 rounded-2xl border border-border" />
        <div>
          <h2 id="install-heading" className="text-xl font-bold">Yerosan Girma Portfolio</h2>
          <p className="text-sm text-ink-secondary mt-1">Full-Stack Developer</p>
        </div>
      </div>

      {isInstalled ? (
        <>
          <p className="text-ink-secondary mt-4">This app is already installed on your device. You can launch it from your home screen or app drawer.</p>
          <div className="flex gap-3 mt-5">
            <button type="button" className="btn-primary flex-1 py-3" onClick={onClose}>
              <Check size={16} className="inline mr-2" aria-hidden="true" />
              Got it
            </button>
            <button type="button" className="btn-secondary flex-1 py-3" onClick={handleShare}>
              {copied ? (
                <>
                  <Check size={16} className="inline mr-2" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Share size={16} className="inline mr-2" aria-hidden="true" />
                  Share
                </>
              )}
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-ink-secondary mt-4">Install this portfolio app for offline access and quick launch from your home screen.</p>

          <div className="flex gap-3 mt-5">
            {state === "ready" || state === "busy" ? (
              <button type="button" className="btn-primary flex-1 py-3" disabled={state === "busy"}
                onClick={() => void install(() => {})}>
                <Download size={16} className="inline mr-2" aria-hidden="true" />
                Install App
              </button>
            ) : apple ? (
              <button type="button" className="btn-primary flex-1 py-3" onClick={() => {
                // Try to trigger install prompt
                void install(() => {});
              }}>
                <Download size={16} className="inline mr-2" aria-hidden="true" />
                Install
              </button>
            ) : (
              <button type="button" className="btn-primary flex-1 py-3" onClick={() => {
                // Try to trigger install prompt
                void install(() => {});
              }}>
                <Download size={16} className="inline mr-2" aria-hidden="true" />
                Install
              </button>
            )}
            <button type="button" className="btn-secondary flex-1 py-3" onClick={handleShare}>
              {copied ? (
                <>
                  <Check size={16} className="inline mr-2" aria-hidden="true" />
                  Copied!
                </>
              ) : (
                <>
                  <Share size={16} className="inline mr-2" aria-hidden="true" />
                  Share
                </>
              )}
            </button>
          </div>

          {apple ? (
            <ol className="list-decimal pl-6 marker:text-primary mt-6 space-y-2 text-sm text-ink-secondary">
              <li>Open this website in Safari</li>
              <li>Tap the <Share className="inline text-primary" size={14} aria-hidden="true" /> Share icon</li>
              <li>Select <PlusSquare className="inline text-primary" size={14} aria-hidden="true" /> Add to Home Screen</li>
              <li>Tap Add to install</li>
            </ol>
          ) : !window.isSecureContext ? (
            <p className="mt-6 text-sm text-ink-secondary">Open the HTTPS version of this site to install it.</p>
          ) : (
            <p className="mt-6 text-sm text-ink-secondary">Your browser will offer installation automatically. Look for the install icon in the address bar or browser menu.</p>
          )}
        </>
      )}

      <div className="mt-6 pt-4 border-t border-border">
        <p className="text-xs text-ink-muted">Share this app with others:</p>
        <div className="flex items-center gap-2 mt-2 p-2 bg-surface-sunken rounded-lg">
          <LinkIcon size={14} className="text-ink-muted shrink-0" />
          <input
            type="text"
            readOnly
            value={window.location.origin + window.location.pathname + "?install=true"}
            className="flex-1 bg-transparent text-xs text-ink-secondary outline-none"
          />
          <button
            type="button"
            onClick={() => {
              const installUrl = window.location.origin + window.location.pathname + "?install=true";
              navigator.clipboard.writeText(installUrl);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
            className="text-xs text-primary hover:underline cursor-pointer"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
