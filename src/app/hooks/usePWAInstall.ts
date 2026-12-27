import { useSyncExternalStore } from "react";

interface InstallEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const standalone = window.matchMedia("(display-mode: standalone)");
let installed = false;
const startup = window as Window & { earlyInstall?: InstallEvent; captureInstall?: EventListener };
let pending = startup.earlyInstall;
if (startup.captureInstall) window.removeEventListener("beforeinstallprompt", startup.captureInstall);
delete startup.captureInstall;
delete startup.earlyInstall;
let prompting = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach(listener => listener());

// Check if already installed on load
function checkInstalled() {
  if (standalone.matches || ("standalone" in navigator && navigator.standalone)) {
    installed = true;
  }
}
checkInstalled();

// Capture once, before React or a lazy route mounts. The event is single-use.
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  pending = event as InstallEvent;
  installed = false;
  notify();
});
window.addEventListener("appinstalled", () => {
  installed = true;
  pending = undefined;
  notify();
});

function subscribe(listener: () => void) {
  listeners.add(listener);
  standalone.addEventListener("change", listener);
  return () => {
    listeners.delete(listener);
    standalone.removeEventListener("change", listener);
  };
}

function snapshot() {
  if (installed || standalone.matches || ("standalone" in navigator && navigator.standalone)) return "hidden";
  return prompting ? "busy" : pending ? "ready" : "manual";
}

async function install(showHelp: () => void) {
  if (prompting || snapshot() === "hidden") return;
  if (!pending) return showHelp();
  const event = pending;
  pending = undefined;
  prompting = true;
  try { sessionStorage.setItem("install-dismissed", "1"); } catch { /* Storage may be blocked. */ }
  notify();
  try {
    await event.prompt();
    if ((await event.userChoice).outcome === "accepted") installed = true;
  } catch {
    showHelp();
  } finally {
    prompting = false;
    notify();
  }
}

export function usePWAInstall() {
  return { state: useSyncExternalStore(subscribe, snapshot), install };
}
