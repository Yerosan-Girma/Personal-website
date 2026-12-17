import { useRef, type ReactNode } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { useAnimationProfile } from "./Reveal";

interface ParallaxSectionProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  distance?: number;
  offset?: ["start end", "end start"] | ["start start", "end start"];
}

/**
 * Scroll-linked vertical parallax wrapper for backgrounds, watermarks, and media.
 * Automatically disables transform offsets on mobile, coarse touch, short landscape,
 * and prefers-reduced-motion environments to preserve scrolling performance.
 */
export function ParallaxSection({
  children,
  className = "",
  innerClassName = "h-full w-full",
  distance = 22,
  offset = ["start end", "end start"],
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const profile = useAnimationProfile();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const activeDistance = profile.allowParallax ? distance : 0;
  const y = useTransform(scrollYProgress, [0, 1], [activeDistance, -activeDistance]);

  return (
    <div ref={ref} className={className}>
      <m.div className={innerClassName} style={profile.allowParallax ? { y } : undefined}>
        {children}
      </m.div>
    </div>
  );
}
