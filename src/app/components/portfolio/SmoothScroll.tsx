import { useEffect, useRef } from "react";
import { registerLenisController, type LenisController } from "../../utils/springPhysics";

interface SmoothScrollProps {
  paused?: boolean;
}

/**
 * SmoothScroll — Initializes Lenis immediately on mount for silky wheel physics
 * and pauses/resumes cleanly when modals open without destroying scroll state.
 */
export function SmoothScroll({ paused = false }: SmoothScrollProps) {
  const lenisRef = useRef<LenisController | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const inst = lenisRef.current;
    if (!inst) return;
    if (paused) inst.stop();
    else inst.start();
  }, [paused]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const narrow = window.matchMedia("(max-width: 1023px)").matches;
    if (reduced || coarse || narrow) return;

    let cancelled = false;
    let rafId = 0;

    const init = async () => {
      try {
        const { default: Lenis } = await import("lenis");
        if (cancelled) return;

        document.documentElement.classList.add("has-smooth-scroll");

        const lenis = new Lenis({
          lerp: 0.09,
          duration: 1.15,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.95,
        }) as unknown as LenisController;

        lenisRef.current = lenis;
        registerLenisController(lenis);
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

    init();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      registerLenisController(null);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("has-smooth-scroll");
    };
  }, []);

  return null;
}
