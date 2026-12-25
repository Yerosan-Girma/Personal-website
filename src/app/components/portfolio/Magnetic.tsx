import { useEffect, useRef, type ReactNode } from "react";
import { createSpring, isSpringSettled, stepSpring } from "../../utils/springPhysics";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Magnetic — 120Hz sub-stepped spring-physics pointer attraction matching reference site.
 */
export function Magnetic({ children, strength = 0.28, className = "" }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return;

    const sx = createSpring(0, "follow");
    const sy = createSpring(0, "follow");
    let rafId = 0;
    let lastTime = 0;

    const tick = (now: number) => {
      rafId = 0;
      const dt = lastTime ? (now - lastTime) / 1000 : 1 / 60;
      lastTime = now;

      stepSpring(sx, dt);
      stepSpring(sy, dt);

      el.style.transform = `translate3d(${sx.value.toFixed(2)}px, ${sy.value.toFixed(2)}px, 0)`;

      if (isSpringSettled(sx) && isSpringSettled(sy)) {
        lastTime = 0;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      sx.target = (e.clientX - (rect.left + rect.width / 2)) * strength;
      sy.target = (e.clientY - (rect.top + rect.height / 2)) * strength;
      scheduleTick();
    };

    const onLeave = () => {
      sx.target = 0;
      sy.target = 0;
      scheduleTick();
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.transform = "";
    };
  }, [strength]);

  return <div ref={ref} className={`magnetic inline-flex ${className}`}>{children}</div>;
}
