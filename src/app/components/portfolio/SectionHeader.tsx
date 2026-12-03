import { motion } from "motion/react";
import { useOptimizedScrollAnimation } from "../../hooks/useOptimizedScrollAnimation";

interface SectionHeaderProps {
  number?: string;
  eyebrow?: string;
  title: string;
  titleAccent?: string; /** Word rendered with gradient accent (appended after title) */
  lead?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  titleAccent,
  lead,
  align = "center",
}: SectionHeaderProps) {
  const { ref, isInView, animationDuration, shouldAnimate } = useOptimizedScrollAnimation(500, 0);
  const centered = align === "center";

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      initial={shouldAnimate ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
      animate={isInView ? { opacity: 1, y: 0 } : shouldAnimate ? { opacity: 0, y: 24 } : {}}
      transition={shouldAnimate ? { duration: animationDuration / 1000, ease: [0.22, 1, 0.36, 1] } : { duration: 0 }}
      className={`mb-10 sm:mb-14 ${centered ? "text-center" : "text-left"}`}
    >
      {/* Mono numbered eyebrow */}
      {(number || eyebrow) && (
        <div className={`flex items-center gap-3 mb-3 ${centered ? "justify-center" : ""}`}>
          {number && (
            <span className="font-mono text-xs text-muted-foreground tracking-[0.2em]">
              {number}
            </span>
          )}
          {number && eyebrow && (
            <span className="w-5 h-px bg-border" aria-hidden="true" />
          )}
          {eyebrow && (
            <span className="font-mono text-xs tracking-[0.18em] uppercase text-muted-foreground">
              {eyebrow}
            </span>
          )}
        </div>
      )}

      {/* Section headline */}
      <h2 className={`type-section text-foreground ${centered ? "" : ""}`}>
        {title}
        {titleAccent && (
          <>
            {" "}
            <span className="gradient-accent">{titleAccent}</span>
          </>
        )}
      </h2>

      {/* One-line lead */}
      {lead && (
        <p
          className={`mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed font-normal max-w-xl ${
            centered ? "mx-auto" : ""
          }`}
        >
          {lead}
        </p>
      )}
    </motion.div>
  );
}
