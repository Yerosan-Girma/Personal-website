import { forwardRef, type ReactNode } from "react";
import { m } from "motion/react";
import { useAnimationProfile } from "./Reveal";

export const PageTransition = forwardRef<HTMLDivElement, { children: ReactNode }>(
  function PageTransition({ children }, ref) {
    const { reducedMotion } = useAnimationProfile();

    return (
      <m.div
        ref={ref}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </m.div>
    );
  }
);
