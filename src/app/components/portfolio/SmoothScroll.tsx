import { useEffect, useRef } from "react";

interface SmoothScrollProps {
  paused?: boolean;
}

interface LenisLike {
  raf: (t: number) => void;
  destroy: () => void;
  stop: () => void;
  start: () => void;
}

/**
 * SmoothScroll — Dynamically loads a single persistent Lenis instance
 * after initial paint idle and pauses cleanly without destroying state.
 */
export function SmoothScroll({ paused = false }: SmoothScrollProps) {
  const lenisRef = useRef<LenisLike | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const instance = lenisRef.current;
    if (!instance) return;
    if (paused) instance.stop();
    else instance.start();
  }, [paused]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduced || coarse) return;

    let cancelled = false;
    let started = false;
    let rafId = 0;

    const startLenis = async () => {
      if (started || cancelled) return;
      started = true;
      try {
        const { default: Lenis } = await import("lenis");
        if (cancelled) return;

        const lenis = new Lenis({
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.95,
          anchors: true,
        });
        lenisRef.current = lenis;
        if (pausedRef.current) lenis.stop();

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
    const idleTimer = window.setTimeout(startLenis, 900);

    return () => {
      cancelled = true;
      window.clearTimeout(idleTimer);
      events.forEach((ev) => window.removeEventListener(ev, startLenis));
      cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  return null;
}
