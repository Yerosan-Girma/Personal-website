import { m, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * GPU-composited top scroll progress bar driven by Motion's scrollYProgress.
 */
export function ScrollProgress() {
  const reducedMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX: reducedMotion ? scrollYProgress : smoothProgress }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-primary origin-left z-[60] pointer-events-none"
    />
  );
}
