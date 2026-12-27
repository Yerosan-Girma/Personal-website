// Run `node scripts/generate-pwa-icons.mjs` after changing the YG mark.
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const svg = await readFile(new URL("../public/favicon.svg", import.meta.url));
const icons = new URL("../public/icons/", import.meta.url);
const background = "#050505";
await mkdir(icons, { recursive: true });

async function render(filename, size, { opaque = false, inset = 0 } = {}) {
  const mark = sharp(svg, { density: 1152 }).resize(size - inset * 2);
  if (opaque) mark.flatten({ background });
  if (inset) mark.extend({ top: inset, right: inset, bottom: inset, left: inset, background });
  await mark.png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL(filename, icons)));
}

for (const size of [192, 512]) {
  await render(`icon-${size}x${size}.png`, size);
  // Keep all three parts of the mark within the central 80% diameter safe circle.
  await render(`maskable-icon-${size}x${size}.png`, size, {
    opaque: true,
    inset: Math.ceil(size * 0.1),
  });
}

await render("apple-touch-icon.png", 180, { opaque: true });
await render("favicon-32x32.png", 32);
