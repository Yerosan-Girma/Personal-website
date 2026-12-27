import { useEffect, useState } from "react";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";

export function UpdateNotification() {
  const online = useOnlineStatus();
  const [waiting, setWaiting] = useState<ServiceWorker>();
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const container = navigator.serviceWorker;
    const subscriptions = new AbortController();
    const { signal } = subscriptions;
    let timer: number | undefined;
    let controller = container.controller;
    container.addEventListener("controllerchange", () => {
      // First install claims this page too. Only a replacement needs a reload.
      if (controller && controller !== container.controller) location.reload();
      controller = container.controller;
    }, { signal });

    async function register() {
      const reg = import.meta.env.DEV
        ? await container.register("/dev-sw.js?dev-sw", { type: "module", scope: "/" })
        : await container.register("/sw.js", { updateViaCache: "none" });
      if (signal.aborted) return;
      if (reg.waiting && reg.active) setWaiting(reg.waiting);
      function watch() {
        const worker = reg.installing;
        if (!worker) return;
        worker.addEventListener("statechange", () => {
          if (worker.state === "installed" && reg.active) setWaiting(worker);
        }, { signal });
      }
      reg.addEventListener("updatefound", watch, { signal });
      watch();
      let checked = Date.now();
      function check() {
        if (!navigator.onLine || document.hidden || reg.installing || Date.now() - checked < 60000) return;
        checked = Date.now();
        void reg.update().catch(() => { /* Try on the next foreground or online event. */ });
      }
      window.addEventListener("online", check, { signal });
      document.addEventListener("visibilitychange", check, { signal });
      timer = window.setInterval(check, 60 * 60 * 1000);
    }
    void register().catch(error => console.warn("Offline access unavailable", error));
    return () => {
      subscriptions.abort();
      window.clearInterval(timer);
    };
  }, []);

  if (!waiting || !online) return null;
  return (
    <aside id="app-update" role="status" className="fixed inset-x-4 sm:left-auto sm:right-6 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 max-w-sm bg-surface text-foreground border border-border-strong rounded-2xl shadow-xl p-5 print:hidden">
      <p className="font-semibold">A new version of my portfolio is available.</p>
      <div className="flex flex-wrap items-center gap-3 mt-4">
        <button type="button" disabled={updating} className="btn-primary px-5" onClick={() => {
          setUpdating(true);
          waiting.postMessage({ type: "SKIP_WAITING" });
        }}>{updating ? "Updating…" : "Update Now"}</button>
        <button type="button" disabled={updating} className="btn-secondary px-5" onClick={() => setWaiting(undefined)}>Later</button>
      </div>
    </aside>
  );
}
