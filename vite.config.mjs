import { defineConfig } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { compression } from "vite-plugin-compression2";
import { visualizer } from "rollup-plugin-visualizer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const analyze = process.env.ANALYZE === "true";

function criticalHtmlPlugin() {
  return {
    name: "critical-html-optimization",
    transformIndexHtml(html, ctx) {
      if (!ctx?.bundle) return html;
      const files = Object.keys(ctx.bundle);

      // Replace external render-blocking CSS with inline <style> (saves critical RTT)
      let out = html.replace(
        /<link\s+rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>\s*/gi,
        (match, cssPath) => {
          const chunk = ctx.bundle[cssPath];
          if (chunk && chunk.type === "asset" && typeof chunk.source === "string") {
            const safeCss = chunk.source.replace(/<\/style/gi, "<\\/style");
            return `<style>${safeCss}</style>\n    `;
          }
          return match;
        }
      );

      const tags = [];
      const avif420 = files.find((f) => /yeroimage1-420w-.*\.avif$/i.test(f));
      const avif840 = files.find((f) => /yeroimage1-840w-.*\.avif$/i.test(f));
      if (avif420 && avif840) {
        tags.push({
          tag: "link",
          attrs: {
            rel: "preload",
            as: "image",
            type: "image/avif",
            imagesrcset: `/${avif420} 420w, /${avif840} 840w`,
            imagesizes: "(max-width: 640px) 330px, 400px",
            fetchpriority: "high",
          },
          injectTo: "head-prepend",
        });
      }

      // Preload H1 display + serif fonts so hero headline renders with near-zero font-swap shift
      const spaceFont = files.find((f) => /space-grotesk-latin-wght-normal-.*\.woff2$/i.test(f));
      const serifFont = files.find((f) => /instrument-serif-latin-400-italic-.*\.woff2$/i.test(f));
      for (const fontFile of [spaceFont, serifFont]) {
        if (fontFile) {
          tags.push({
            tag: "link",
            attrs: {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              href: `/${fontFile}`,
              crossorigin: "",
            },
            injectTo: "head-prepend",
          });
        }
      }

      return { html: out, tags };
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    criticalHtmlPlugin(),
    compression({
      algorithms: ["gzip", "brotliCompress"],
      exclude: [/\.(avif|webp|jpe?g|png|gif|pdf|woff2)$/i],
      skipIfLargerOrEqual: true,
    }),
    analyze &&
      visualizer({
        filename: "dist/bundle-stats.html",
        gzipSize: true,
        brotliSize: true,
        open: false,
      }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    chunkSizeWarningLimit: 500,
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router"],
          "vendor-motion": ["motion"],
          "vendor-icons": ["lucide-react"],
        },
      },
    },
  },
  assetsInclude: [
    "**/*.svg",
    "**/*.avif",
    "**/*.webp",
    "**/*.jpg",
    "**/*.jpeg",
    "**/*.png",
    "**/*.pdf",
  ],
});
