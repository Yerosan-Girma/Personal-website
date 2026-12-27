import { toast } from "../components/portfolio/Toast";

const filename = "Yerosan-Girma-Full-Stack-Developer-CV.pdf";

export async function downloadCV() {
  try {
    // Browser download managers can bypass the worker. Fetch the cached PDF first.
    const response = await fetch("/" + filename);
    if (!response.ok || !response.headers.get("content-type")?.includes("application/pdf")) {
      throw new Error("CV unavailable");
    }
    const link = document.createElement("a");
    const url = URL.createObjectURL(await response.blob());
    link.download = filename;
    link.href = url;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
  } catch {
    toast.error("CV unavailable", { description: "Check your connection and try again." });
  }
}
