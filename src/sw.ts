/// <reference lib="webworker" />
import { clientsClaim } from "workbox-core";
import { cleanupOutdatedCaches, matchPrecache, precacheAndRoute } from "workbox-precaching";
import { NavigationRoute, registerRoute, setCatchHandler } from "workbox-routing";

declare const self: ServiceWorkerGlobalScope;

// Workbox revisions keep the shell, route chunks, responsive images and PDFs in sync.
precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();
clientsClaim();

self.addEventListener("message", event => {
  if (event.data?.type === "SKIP_WAITING") event.waitUntil(self.skipWaiting());
});

registerRoute(new NavigationRoute(async ({ request, url }) => {
  if (!/\.[^/]+$/.test(url.pathname)) {
    const shell = await matchPrecache("/index.html");
    if (shell) return shell;
  }
  return fetch(request);
}));

setCatchHandler(async ({ request }) => {
  if (request.mode === "navigate") {
    return (await matchPrecache("/offline.html")) ?? Response.error();
  }
  return Response.error();
});
