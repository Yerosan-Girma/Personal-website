import { createServer } from "vite";
import { renderToBuffer } from "@react-pdf/renderer";

const fileName = "Yerosan-Girma-Full-Stack-Developer-CV.pdf";

async function render(server) {
  const { ResumePDF } = await server.ssrLoadModule("/src/app/components/portfolio/ResumePDF.tsx");
  const { resumeData } = await server.ssrLoadModule("/src/data/resumeData.ts");
  return renderToBuffer(ResumePDF({ data: resumeData }));
}

// Use the same template in development and at build time. No PDF renderer ships to the browser.
export function portfolioPdf() {
  return {
    name: "portfolio-pdf",
    configureServer(server) {
      server.middlewares.use("/" + fileName, async (_, res, next) => {
        try {
          const pdf = await render(server);
          res.setHeader("Content-Type", "application/pdf");
          res.end(pdf);
        } catch (error) {
          next(error);
        }
      });
    },
    async generateBundle() {
      const server = await createServer({
        configFile: false,
        server: { middlewareMode: true, hmr: false, watch: null },
        optimizeDeps: { noDiscovery: true },
        esbuild: { jsx: "automatic" },
      });
      try {
        this.emitFile({ type: "asset", fileName, source: await render(server) });
      } finally {
        await server.close();
      }
    },
  };
}
