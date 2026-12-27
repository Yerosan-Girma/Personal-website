// Run `node scripts/generate-pwa-icons.mjs` to generate PWA icons from profile photo.
import { mkdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const profilePhoto = await readFile(new URL("../src/app/components/image/yeroimage1.jpg", import.meta.url));
const icons = new URL("../public/icons/", import.meta.url);
const background = "#050505";
await mkdir(icons, { recursive: true });

async function renderIcon(filename, size, { maskable = false } = {}) {
  const baseSize = maskable ? size : size;
  let icon = sharp(profilePhoto)
    .resize(baseSize, baseSize, {
      fit: "cover",
      position: "center",
    });

  if (maskable) {
    // For maskable icons, add padding and ensure full fill
    const padding = Math.ceil(size * 0.1);
    icon = icon
      .extend({
        top: padding,
        right: padding,
        bottom: padding,
        left: padding,
        background,
      })
      .resize(size, size);
  }

  await icon.png({ compressionLevel: 9 }).toFile(fileURLToPath(new URL(filename, icons)));
}

// Generate standard icons
for (const size of [192, 512]) {
  await renderIcon(`icon-${size}x${size}.png`, size, { maskable: false });
  await renderIcon(`maskable-icon-${size}x${size}.png`, size, { maskable: true });
}

// Generate Apple touch icon and favicon
await renderIcon("apple-touch-icon.png", 180, { maskable: false });
await renderIcon("favicon-32x32.png", 32, { maskable: false });

console.log("PWA icons generated from profile photo successfully.");
