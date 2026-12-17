import type { ReactNode } from "react";
import { m, useReducedMotion } from "motion/react";

export function PageTransition({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <m.div
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
