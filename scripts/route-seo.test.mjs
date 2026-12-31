import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { routeHtml } from "./route-seo.mjs";
import seo from "../src/app/data/seo.json" with { type: "json" };

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

test("homepage metadata uses the production domain", () => {
  assert.ok(html.includes('<link rel="canonical" href="' + seo.origin + '/"'));
  assert.ok(html.includes('"url": "' + seo.origin + '/"'));
  assert.ok(html.includes('<meta property="og:url" content="' + seo.origin + '/"'));
});

for (const route of ["/projects", "/resume"]) {
  test(route + " direct response has distinct metadata and unchanged app shell", () => {
    const output = routeHtml(html, route);
    const page = seo.pages[route];
    const url = seo.origin + route;
    assert.ok(output.includes("<title>" + page.title + "</title>"));
    assert.ok(output.includes('rel="canonical" href="' + url + '"'));
    assert.ok(output.includes('property="og:url" content="' + url + '"'));
    assert.ok(output.includes('name="twitter:title" content="' + page.title + '"'));
    assert.ok(output.includes(page.description));
    assert.equal(output.split("<body")[1], html.split("<body")[1]);
    assert.equal((output.match(/rel="canonical"/g) || []).length, 1);
    assert.ok(output.includes('"url": "' + seo.origin + '/"'));
  });
}

test("robots and sitemap reference only current canonical routes", async () => {
  const robots = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.ok(robots.includes("Allow: /"));
  assert.ok(robots.includes("Sitemap: " + seo.origin + "/sitemap.xml"));
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]), Object.keys(seo.pages).map(route => seo.origin + route));
});
