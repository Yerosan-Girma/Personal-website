import { useEffect } from "react";
import { createSpring, isSpringSettled, stepSpring } from "../../utils/springPhysics";

/**
 * InteractiveEffects — Global delegated [data-tilt] 3D spring handler
 * and .hero__spot pointer-following radial spotlight, matching the reference physics.
 */
export function InteractiveEffects() {
  useEffect(() => {
    const fineHover = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fineHover || reduced) return;

    const rotX = createSpring(0, "follow");
    const rotY = createSpring(0, "follow");

    let activeTiltEl: HTMLElement | null = null;
    let pointerPos: { x: number; y: number } | null = null;
    let tiltRect: DOMRect | null = null;
    let rafId = 0;
    let lastTime = 0;

    const heroEl = document.querySelector<HTMLElement>("#home");
    const heroSpot = heroEl?.querySelector<HTMLElement>(".hero__spot") ?? null;

    const clampHalf = (v: number) => Math.max(-0.5, Math.min(0.5, v));

    const resetEl = (el: HTMLElement | null) => {
      if (!el) return;
      el.classList.remove("is-tilting");
      el.style.transform = "";
    };

    const updateTargets = () => {
      if (!activeTiltEl || !pointerPos) {
        rotX.target = 0;
        rotY.target = 0;
        return;
      }
      if (!tiltRect) {
        tiltRect = activeTiltEl.getBoundingClientRect();
      }
      if (tiltRect.width && tiltRect.height) {
        const ny = clampHalf((pointerPos.y - tiltRect.top) / tiltRect.height - 0.5);
        const nx = clampHalf((pointerPos.x - tiltRect.left) / tiltRect.width - 0.5);
        // Subtle 2-5 degree interactive tilt (max +/-3.5 deg)
        rotX.target = 3.5 * -ny * 2;
        rotY.target = 3.5 * nx * 2;
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      const dt = lastTime ? (now - lastTime) / 1000 : 1 / 60;
      lastTime = now;

      stepSpring(rotX, dt);
      stepSpring(rotY, dt);

      if (activeTiltEl && pointerPos && tiltRect) {
        activeTiltEl.classList.add("is-tilting");
        activeTiltEl.style.transform = `perspective(1200px) rotateX(${rotX.value.toFixed(
          2
        )}deg) rotateY(${rotY.value.toFixed(2)}deg) translateZ(4px)`;
      }

      if (heroSpot && heroEl && pointerPos) {
        const hRect = heroEl.getBoundingClientRect();
        if (hRect.bottom > 0 && hRect.top < window.innerHeight) {
          const sx = pointerPos.x - hRect.left - 280;
          const sy = pointerPos.y - hRect.top - 280;
          heroSpot.style.opacity = "1";
          heroSpot.style.transform = `translate3d(${sx.toFixed(0)}px, ${sy.toFixed(0)}px, 0)`;
        } else {
          heroSpot.style.opacity = "0";
        }
      }

      if (isSpringSettled(rotX) && isSpringSettled(rotY)) {
        lastTime = 0;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-tilt]") : null;
      if (target !== activeTiltEl) {
        resetEl(activeTiltEl);
        activeTiltEl = target;
        tiltRect = null;
        rotX.value = 0;
        rotY.value = 0;
        rotX.velocity = 0;
        rotY.velocity = 0;
      }
      pointerPos = { x: e.clientX, y: e.clientY };
      updateTargets();
      const inHero = Boolean(
        heroSpot && heroEl && heroEl.getBoundingClientRect().bottom > 0
      );
      if (activeTiltEl || inHero || !isSpringSettled(rotX) || !isSpringSettled(rotY)) {
        scheduleTick();
      }
    };

    const onPointerLeave = () => {
      resetEl(activeTiltEl);
      activeTiltEl = null;
      pointerPos = null;
      tiltRect = null;
      rotX.target = 0;
      rotY.target = 0;
      rotX.velocity = 0;
      rotY.velocity = 0;
      if (heroSpot) heroSpot.style.opacity = "0";
      scheduleTick();
    };

    const onScroll = () => {
      if (activeTiltEl) {
        tiltRect = null;
        updateTargets();
        scheduleTick();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
      resetEl(activeTiltEl);
    };
  }, []);

  return null;
}
