import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

const INTERACTIVE = 'a, button, [role="button"], [role="tab"], [data-tilt]';
const EDITABLE = 'input, textarea, select, [contenteditable="true"]';

/** One lightweight, translucent pointer halo. The system cursor stays visible. */
export function CustomCursor() {
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const halo = haloRef.current;
    if (!halo) return;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let visible = false;
    let raf = 0;

    const tick = () => {
      raf = 0;
      x += (tx - x) * 0.3;
      y += (ty - y) * 0.3;
      halo.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) {
        raf = requestAnimationFrame(tick);
      }
    };

    const hide = () => {
      visible = false;
      halo.classList.remove("is-active", "is-hovering");
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !(event.target instanceof Element) ||
        event.target.closest(EDITABLE) || document.hidden) {
        hide();
        return;
      }
      tx = event.clientX;
      ty = event.clientY;
      if (!visible) {
        x = tx;
        y = ty;
        visible = true;
        halo.classList.add("is-active");
      }
      halo.classList.toggle("is-hovering", Boolean(event.target.closest(INTERACTIVE)));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onVisibility = () => { if (document.hidden) hide(); };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return createPortal(
    <div ref={haloRef} className="portfolio-pointer-halo" aria-hidden="true"><span /></div>,
    document.body
  );
}
