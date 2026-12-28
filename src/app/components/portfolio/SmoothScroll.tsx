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
  const syncRef = useRef<(() => void) | null>(null);
  pausedRef.current = paused;

  useEffect(() => {
    syncRef.current?.();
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
          lerp: 0.13,
          duration: 0.85,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 1,
        }) as unknown as LenisController;

        lenisRef.current = lenis;
        registerLenisController(lenis);
        const raf = (time: number) => {
          rafId = 0;
          if (pausedRef.current || document.hidden) return;
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        };
        const sync = () => {
          if (pausedRef.current || document.hidden) {
            if (rafId) cancelAnimationFrame(rafId);
            rafId = 0;
            lenis.stop();
          } else {
            lenis.start();
            if (!rafId) rafId = requestAnimationFrame(raf);
          }
        };
        syncRef.current = sync;
        document.addEventListener("visibilitychange", sync);
        sync();
      } catch {
        // Native scroll remains active if dynamic import fails
      }
    };

    init();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      if (syncRef.current) document.removeEventListener("visibilitychange", syncRef.current);
      syncRef.current = null;
      registerLenisController(null);
      lenisRef.current?.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("has-smooth-scroll");
    };
  }, []);

  return null;
}
