import { useEffect, useState } from "react";
import { useAnimationProfile, useOnceVisible } from "./Reveal";

interface CountUpProps {
  value: number;
  suffix?: string;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

/**
 * Smooth cubic-out numeric counter triggered once on viewport entry.
 * Renders the final value directly when prefers-reduced-motion is active.
 */
export function CountUp({
  value,
  suffix = "",
  duration = 850,
  immediate = false,
  className = "",
}: CountUpProps) {
  const { reducedMotion } = useAnimationProfile();
  const [ref, visible] = useOnceVisible<HTMLSpanElement>({
    reducedMotion,
    immediate,
  });
  const [display, setDisplay] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setDisplay(value);
      return;
    }
    if (!visible) return;

    let rafId = 0;
    let startTime = 0;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, duration, visible, reducedMotion]);

  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      <span aria-hidden="true">
        {display}
        {suffix}
      </span>
    </span>
  );
}
