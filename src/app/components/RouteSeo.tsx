import { useEffect } from "react";
import { useLocation } from "react-router";
import seo from "../data/seo.json";

// Keep the shared PWA shell and client-side navigation consistent with the
// route-specific HTML served on a direct production request.
export function RouteSeo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const route = path === "/home" || path === "/portfolio" ? "/" : path;
    const pages = seo.pages as Record<string, { title: string; description: string }>;
    const page = Object.hasOwn(pages, route) ? pages[route] : undefined;
    const setMeta = (attribute: "name" | "property", name: string, content: string) => {
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, name);
        document.head.append(tag);
      }
      tag.content = content;
    };
    if (!page) {
      document.title = "Page not found — Yerosan Girma";
      let robots = document.head.querySelector<HTMLMetaElement>('meta[data-route-seo="robots"]');
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        robots.dataset.routeSeo = "robots";
        document.head.append(robots);
      }
      robots.content = "noindex";
      document.head.querySelector('link[rel="canonical"]')?.remove();
      return;
    }
    document.head.querySelector('meta[data-route-seo="robots"]')?.remove();
    const url = seo.origin + route;
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.append(canonical);
    }
    canonical.href = url;
    document.title = page.title;
    setMeta("name", "description", page.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("name", "twitter:title", page.title);
    setMeta("name", "twitter:description", page.description);
  }, [pathname]);
  return null;
}
