import { useEffect } from "react";

interface SmoothScrollProps {
  paused?: boolean;
}

/**
 * SmoothScroll — Dynamically loads Lenis after initial paint idle
 * so it adds zero critical-path JS and zero TBT during hydration.
 */
export function SmoothScroll({ paused = false }: SmoothScrollProps) {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    let cancelled = false;
    let started = false;
    let rafId = 0;
    let instance: { raf: (t: number) => void; destroy: () => void; stop: () => void } | null = null;

    const startLenis = async () => {
      if (started || cancelled) return;
      started = true;
      try {
        const { default: Lenis } = await import("lenis");
        if (cancelled) return;

        const lenis = new Lenis({
          duration: 1.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          anchors: true,
        });
        instance = lenis;
        if (paused) lenis.stop();

        const raf = (time: number) => {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        rafId = requestAnimationFrame(raf);
      } catch {
        // Native scroll remains active if dynamic import fails
      }
    };

    const events: (keyof WindowEventMap)[] = ["wheel", "touchmove", "keydown"];
    events.forEach((ev) => window.addEventListener(ev, startLenis, { once: true, passive: true }));

    return () => {
      cancelled = true;
      events.forEach((ev) => window.removeEventListener(ev, startLenis));
      cancelAnimationFrame(rafId);
      instance?.destroy();
    };
  }, [paused]);

  return null;
}
