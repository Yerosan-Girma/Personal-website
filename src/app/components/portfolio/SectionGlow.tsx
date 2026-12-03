interface SectionGlowProps {
  /** Accent color + placement preset */
  variant?: "cyan-tl" | "violet-br" | "cyan-bl" | "violet-tr" | "emerald-tr" | "amber-bl";
}

/**
 * SectionGlow — subtle per-section ambient gradient wash.
 * Pure CSS radial gradients with a slow drift animation.
 * The animation is disabled on viewports < 480px and under
 * prefers-reduced-motion (see theme.css), so it costs nothing
 * on constrained devices and stays a static gradient otherwise.
 */
export function SectionGlow({ variant = "cyan-tl" }: SectionGlowProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className={`section-glow section-glow--${variant}`} />
    </div>
  );
}
