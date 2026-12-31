import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import seo from "../src/app/data/seo.json" with { type: "json" };

const escape = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export function routeHtml(html, route) {
  const page = seo.pages[route];
  if (!page) throw new Error("Unknown SEO route: " + route);
  const url = seo.origin + route;
  // Fail the build if metadata disappears or the expected HTML shape changes.
  const replace = (input, pattern, replacement) => {
    if (!pattern.test(input)) throw new Error("Missing SEO tag: " + pattern);
    return input.replace(pattern, replacement);
  };
  let out = replace(html, /<title>[^<]*<\/title>/, "<title>" + escape(page.title) + "</title>");
  out = replace(out, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, (_, a, b) => a + url + b);
  for (const [attr, name, value] of [
    ["name", "description", page.description],
    ["property", "og:url", url],
    ["property", "og:title", page.title],
    ["property", "og:description", page.description],
    ["name", "twitter:title", page.title],
    ["name", "twitter:description", page.description],
  ]) {
    const pattern = new RegExp('(<meta\\s+' + attr + '="' + name + '"\\s+content=")[^"]*(")');
    out = replace(out, pattern, (_, a, b) => a + escape(value) + b);
  }
  return out;
}

export async function generateRouteHtml(directory = "dist") {
  const html = await readFile(resolve(directory, "index.html"), "utf8");
  for (const route of ["/projects", "/resume"]) {
    await writeFile(resolve(directory, route.slice(1) + ".html"), routeHtml(html, route));
  }
}
