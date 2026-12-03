interface SectionGlowProps {
  /** Accent color + placement preset */
  variant?: "cyan-tl" | "violet-br" | "cyan-bl" | "violet-tr" | "emerald-tr" | "amber-bl";
}

/**
 * SectionGlow — subtle per-section ambient gradient wash.
 * Uses a vertical fade mask so glows never clip into hard horizontal seams at section boundaries.
 */
export function SectionGlow({ variant = "cyan-tl" }: SectionGlowProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
        maskImage:
          "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
      }}
    >
      <div className={`section-glow section-glow--${variant}`} />
    </div>
  );
}
