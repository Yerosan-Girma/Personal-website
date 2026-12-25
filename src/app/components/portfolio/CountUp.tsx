import { useEffect, useState } from "react";
import { useAnimationProfile, useOnceVisible } from "./Reveal";

interface CountUpProps {
  value: number | string;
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

  // If value is a string (e.g., "7+"), render directly without animation
  const isStringValue = typeof value === "string";
  const numericValue = isStringValue ? 0 : value;
  const [display, setDisplay] = useState(reducedMotion ? numericValue : 0);

  useEffect(() => {
    if (reducedMotion || isStringValue) {
      setDisplay(isStringValue ? 0 : value);
      return;
    }
    if (!visible) return;

    let rafId = 0;
    let startTime = 0;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = Math.round((value as number) * eased);
      setDisplay((prev) => (prev === next ? prev : next));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, duration, visible, reducedMotion, isStringValue]);

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">
        {isStringValue ? value : (value as number)}
        {suffix}
      </span>
      <span aria-hidden="true">
        {isStringValue ? value : display}
        {suffix}
      </span>
    </span>
  );
}
