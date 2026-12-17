import { useState, type ReactNode } from "react";
import { m } from "motion/react";
import { EASE_OUT_EXPO, useAnimationProfile, useOnceVisible } from "./Reveal";

export type ImageRevealDirection = "up" | "left" | "right" | "scale";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  direction?: ImageRevealDirection;
  delay?: number;
  immediate?: boolean;
}

const CLIP_HIDDEN: Record<ImageRevealDirection, string> = {
  up: "inset(10% 0% 0% 0%)",
  left: "inset(0% 10% 0% 0%)",
  right: "inset(0% 0% 0% 10%)",
  scale: "inset(0% 0% 0% 0%)",
};

const CLIP_SHOWN = "inset(0% 0% 0% 0%)";

/**
 * Progressive image reveal combining a crisp mask & subtle settle on desktop
 * with lightweight GPU transform + opacity on mobile/touch viewports.
 */
export function ImageReveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  immediate = false,
}: ImageRevealProps) {
  const profile = useAnimationProfile();
  const [ref, visible] = useOnceVisible<HTMLDivElement>({
    reducedMotion: profile.reducedMotion,
    immediate,
  });
  const [settled, setSettled] = useState(profile.reducedMotion);

  const useClip = !profile.reducedMotion && !profile.isMobile && !profile.isTouch && direction !== "scale";
  const initialScale = profile.reducedMotion ? 1 : profile.isMobile ? 1.03 : 1.06;
  const duration = profile.reducedMotion ? 0 : profile.isMobile ? 0.5 : 0.76;
  const effectiveDelay = profile.reducedMotion ? 0 : delay / 1000;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`.trim()}>
      <m.div
        initial={
          profile.reducedMotion
            ? false
            : {
                opacity: 0.15,
                scale: initialScale,
                ...(useClip ? { clipPath: CLIP_HIDDEN[direction] } : {}),
              }
        }
        animate={
          visible
            ? {
                opacity: 1,
                scale: 1,
                ...(useClip ? { clipPath: CLIP_SHOWN } : {}),
              }
            : {
                opacity: 0.15,
                scale: initialScale,
                ...(useClip ? { clipPath: CLIP_HIDDEN[direction] } : {}),
              }
        }
        transition={{
          duration,
          delay: effectiveDelay,
          ease: EASE_OUT_EXPO,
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
