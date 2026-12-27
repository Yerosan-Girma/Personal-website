import { toast } from "../components/portfolio/Toast";

function canOpenWebsite() {
  if (navigator.onLine) return true;
  toast.error("You’re offline", { description: "Reconnect to open external links." });
  return false;
}

// The command palette and About stats launch websites without an anchor.
export function openExternalWebsite(url: string) {
  if (canOpenWebsite()) window.open(url, "_blank", "noopener,noreferrer");
}

export function guardExternalLink(event: MouseEvent) {
  if (event.defaultPrevented || !(event.target instanceof Element)) return;
  if (event.type === "auxclick" && event.button !== 1) return;

  const link = event.target.closest<HTMLAnchorElement>("a[href]");
  // Keep internal routes, cached PDFs, downloads and mail clients available.
  if (!link || !/^https?:$/.test(link.protocol) || link.origin === location.origin) return;
  if (!canOpenWebsite()) event.preventDefault();
}
