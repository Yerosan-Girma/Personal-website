import { useState, type ReactNode } from "react";
import { m } from "motion/react";
import { EASE_SMOOTH, useAnimationProfile, useOnceVisible } from "./Reveal";

export type ImageRevealDirection = "up" | "left" | "right" | "scale";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  direction?: ImageRevealDirection;
  delay?: number;
  immediate?: boolean;
}

/**
 * Progressive GPU-composited image fade-in and subtle slide-up reveal.
 * Preserves immediate readability and never clips or blurs thumbnails.
 */
export function ImageReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: ImageRevealProps) {
  const profile = useAnimationProfile();
  const [ref, visible] = useOnceVisible<HTMLDivElement>({
    reducedMotion: profile.reducedMotion,
    immediate,
  });
  const [settled, setSettled] = useState(profile.reducedMotion);

  const yStart = profile.reducedMotion ? 0 : Math.min(profile.yOffset, 16);
  const initialOpacity = profile.reducedMotion ? 1 : immediate ? 0.85 : 0;
  const effectiveDelay =
    profile.reducedMotion || immediate
      ? 0
      : (profile.isMobile || profile.isTouch ? Math.min(delay * 0.6, 160) : Math.min(delay, 240)) / 1000;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`.trim()}>
      <m.div
        initial={
          profile.reducedMotion
            ? false
            : {
                opacity: initialOpacity,
                y: yStart,
              }
        }
        animate={
          visible
            ? {
                opacity: 1,
                y: 0,
              }
            : {
                opacity: initialOpacity,
                y: yStart,
              }
        }
        transition={{
          duration: profile.duration,
          delay: effectiveDelay,
          ease: EASE_SMOOTH,
        }}
        onAnimationComplete={() => {
          if (visible && !settled) setSettled(true);
        }}
        className="w-full h-full"
        style={!settled && !profile.reducedMotion ? { willChange: "transform, opacity" } : undefined}
      >
        {children}
      </m.div>
    </div>
  );
}
