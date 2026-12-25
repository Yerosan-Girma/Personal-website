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

function ParallaxSectionActive({
  children,
  className = "",
  innerClassName = "h-full w-full",
  distance = 22,
  offset = ["start end", "end start"],
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={className}>
      <m.div className={innerClassName} style={{ y }}>
        {children}
      </m.div>
    </div>
  );
}

/**
 * Scroll-linked vertical parallax wrapper for backgrounds, watermarks, and media.
 * Avoids attaching any scroll listener on mobile, tablet, touch, short-height, or
 * prefers-reduced-motion environments to preserve native scrolling smoothness.
 */
export function ParallaxSection(props: ParallaxSectionProps) {
  const profile = useAnimationProfile();

  if (!profile.allowParallax) {
    return (
      <div className={props.className ?? ""}>
        <div className={props.innerClassName ?? "h-full w-full"}>{props.children}</div>
      </div>
    );
  }

  return <ParallaxSectionActive {...props} />;
}
