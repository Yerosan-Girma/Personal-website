import { useEffect } from "react";
import { createSpring, isSpringSettled, stepSpring } from "../../utils/springPhysics";

/** Batches pointer feedback into one frame and avoids continuous background reads. */
export function InteractiveEffects() {
  useEffect(() => {
    const hero = document.querySelector<HTMLElement>("#home");
    const spot = hero?.querySelector<HTMLElement>(".hero__spot") ?? null;
    const rotX = createSpring(0, "follow");
    const rotY = createSpring(0, "follow");
    let active: HTMLElement | null = null;
    let rect: DOMRect | null = null;
    let heroRect: DOMRect | null = null;
    let point = { x: 0, y: 0 };
    let inHero = false;
    let updateGlow = false;
    let updateTilt = false;
    let frame = 0;
    let previousTime = 0;

    const resetTilt = () => {
      if (active) {
        active.classList.remove("is-tilting");
        active.style.transform = "";
      }
      active = null;
      rect = null;
      rotX.value = rotX.target = rotX.velocity = 0;
      rotY.value = rotY.target = rotY.velocity = 0;
    };
    const hideGlow = () => {
      if (spot && (inHero || updateGlow)) spot.style.opacity = "0";
      inHero = false;
      updateGlow = false;
    };
    const clamp = (v: number) => Math.max(-0.5, Math.min(0.5, v));

    const tick = (now: number) => {
      frame = 0;
      // Read geometry only for a fresh pointer update or after resize.
      if (active && updateTilt) {
        rect ??= active.getBoundingClientRect();
        if (rect.width && rect.height) {
          rotX.target = -4.4 * clamp((point.y - rect.top) / rect.height - 0.5);
          rotY.target = 4.4 * clamp((point.x - rect.left) / rect.width - 0.5);
        }
        updateTilt = false;
      }
      if (spot && hero && updateGlow) {
        heroRect ??= hero.getBoundingClientRect();
        if (inHero) {
          spot.style.transform = `translate3d(${point.x - heroRect.left - 200}px, ${point.y - heroRect.top - 200}px, 0)`;
          spot.style.opacity = "1";
        }
        updateGlow = false;
      }
      if (active) {
        const dt = previousTime ? (now - previousTime) / 1000 : 1 / 60;
        previousTime = now;
        stepSpring(rotX, dt);
        stepSpring(rotY, dt);
        active.classList.add("is-tilting");
        active.style.transform = `perspective(1200px) rotateX(${rotX.value.toFixed(2)}deg) rotateY(${rotY.value.toFixed(2)}deg)`;
        if (!isSpringSettled(rotX) || !isSpringSettled(rotY)) {
          frame = requestAnimationFrame(tick);
          return;
        }
      }
      previousTime = 0;
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>("[data-tilt]");
      if (target !== active) {
        resetTilt();
        active = target;
      }
      point = { x: event.clientX, y: event.clientY };
      updateTilt = Boolean(active);
      const nextInHero = Boolean(hero?.contains(event.target));
      if (nextInHero) {
        inHero = true;
        updateGlow = true;
      } else if (inHero) hideGlow();
      if (updateTilt || updateGlow) schedule();
    };
    const onLeave = () => {
      resetTilt();
      hideGlow();
      previousTime = 0;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };
    const onViewportChange = () => {
      // The next genuine pointer move restarts feedback at the new location.
      heroRect = null;
      onLeave();
    };
    const onVisibility = () => { if (document.hidden) onLeave(); };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onViewportChange, { passive: true });
    window.addEventListener("resize", onViewportChange, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
      document.removeEventListener("visibilitychange", onVisibility);
      onLeave();
    };
  }, []);
  return null;
}
