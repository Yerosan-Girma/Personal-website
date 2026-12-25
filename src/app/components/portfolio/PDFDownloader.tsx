import { useEffect, useRef } from "react";
import { pdf } from "@react-pdf/renderer";
import { ResumePDF } from "./ResumePDF";
import { resumeData as defaultResumeData } from "../../../data/resumeData";
import type { ResumeData } from "../../../types/resume.types";

interface PDFDownloaderProps {
  data?: ResumeData;
  onComplete: () => void;
}

export function PDFDownloader({ data, onComplete }: PDFDownloaderProps) {
  const isGenerating = useRef(false);

  useEffect(() => {
    if (isGenerating.current) return;
    isGenerating.current = true;

    const generatePDF = async () => {
      try {
        const doc = <ResumePDF data={data ?? defaultResumeData} />;
        const blob = await pdf(doc).toBlob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "Yerosan-Girma-Full-Stack-Developer-CV.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      } catch (error) {
        console.error("PDF generation failed:", error);
      } finally {
        onComplete();
      }
    };

    generatePDF();
  }, [data, onComplete]);

  return null;
}
