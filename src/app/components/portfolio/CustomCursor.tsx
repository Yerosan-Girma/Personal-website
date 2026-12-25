import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const INTERACTIVE_SELECTOR =
  'a, button, .magnetic, .project-row, [data-tilt], [role="button"], input, textarea, select, label';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const leadRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const tailRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const fine = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) {
      document.documentElement.classList.remove("has-custom-cursor");
      return;
    }

    const dot = dotRef.current;
    const lead = leadRef.current;
    const mid = midRef.current;
    const tail = tailRef.current;
    if (!dot || !lead || !mid || !tail) return;

    document.documentElement.classList.add("has-custom-cursor");

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let leadX = targetX;
    let leadY = targetY;
    let midX = targetX;
    let midY = targetY;
    let tailX = targetX;
    let tailY = targetY;
    let angle = 0;
    let velocityNorm = 0;
    let isHovering = false;
    let isPressed = false;
    let isActive = false;
    let rafId = 0;

    const tick = () => {
      rafId = 0;

      const dx = targetX - leadX;
      const dy = targetY - leadY;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.6) {
        angle = Math.atan2(dy, dx);
      }

      velocityNorm += 0.3 * (Math.min(dist / 26, 1) - velocityNorm);

      leadX += 0.42 * (targetX - leadX);
      leadY += 0.42 * (targetY - leadY);
      midX += 0.2 * (targetX - midX);
      midY += 0.2 * (targetY - midY);
      tailX += 0.1 * (targetX - tailX);
      tailY += 0.1 * (targetY - tailY);

      const scaleBase = isPressed ? 0.72 : isHovering ? 1.45 : 1;
      const stretchX = 1 + velocityNorm * (isHovering ? 0.35 : 0.8);
      const squashY = 1 - 0.3 * velocityNorm;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${
        isPressed ? 1.6 : isHovering ? 0.5 : 1
      })`;
      lead.style.transform = `translate3d(${leadX}px, ${leadY}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${
        scaleBase * stretchX
      }, ${scaleBase * squashY})`;
      mid.style.transform = `translate3d(${midX}px, ${midY}px, 0) translate(-50%, -50%) rotate(${angle}rad) scale(${
        scaleBase * (1 + 0.45 * velocityNorm)
      }, ${1 - 0.2 * velocityNorm})`;
      tail.style.transform = `translate3d(${tailX}px, ${tailY}px, 0) translate(-50%, -50%) scale(${
        scaleBase * (1 + 0.3 * velocityNorm)
      })`;

      const needsMore =
        Math.abs(targetX - leadX) > 0.2 ||
        Math.abs(targetY - leadY) > 0.2 ||
        Math.abs(targetX - tailX) > 0.2 ||
        Math.abs(targetY - tailY) > 0.2 ||
        velocityNorm > 0.01;

      if (needsMore) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${
        isPressed ? 1.6 : isHovering ? 0.5 : 1
      })`;
      if (!isActive) {
        isActive = true;
        [dot, lead, mid, tail].forEach((el) => el.classList.add("is-active"));
      }
      scheduleTick();
    };

    const onMouseLeaveDoc = () => {
      isActive = false;
      [dot, lead, mid, tail].forEach((el) => el.classList.remove("is-active"));
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null;
      isHovering = Boolean(target);
      scheduleTick();
    };

    const onMouseDown = () => {
      isPressed = true;
      scheduleTick();
    };

    const onMouseUp = () => {
      isPressed = false;
      scheduleTick();
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeaveDoc);
    document.addEventListener("mouseover", onMouseOver);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeaveDoc);
      document.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <>
      <div ref={tailRef} className="cursor-blob cursor-blob--tail" aria-hidden="true" />
      <div ref={midRef} className="cursor-blob cursor-blob--mid" aria-hidden="true" />
      <div ref={leadRef} className="cursor-blob cursor-blob--lead" aria-hidden="true" />
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>,
    document.body
  );
}
