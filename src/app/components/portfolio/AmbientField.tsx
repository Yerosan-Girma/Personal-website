import { useEffect, useRef, useState } from "react";

interface NodePoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

export function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasEnabled, setCanvasEnabled] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const wideEnough = window.innerWidth >= 768;
    const lowCpu = typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 2;

    if (!reduced && finePointer && wideEnough && !lowCpu) {
      const enable = () => setCanvasEnabled(true);
      const events: (keyof WindowEventMap)[] = ["pointermove", "scroll", "wheel", "keydown"];
      events.forEach((ev) => window.addEventListener(ev, enable, { once: true, passive: true }));
      const timer = window.setTimeout(enable, 5500);
      return () => {
        window.clearTimeout(timer);
        events.forEach((ev) => window.removeEventListener(ev, enable));
      };
    }
    setCanvasEnabled(false);
  }, []);

  useEffect(() => {
    if (!canvasEnabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;
    let paused = document.hidden;
    const pointer = { x: -9999, y: -9999, active: false };
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = 24;
    const points: NodePoint[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      r: Math.random() * 1.4 + 0.7,
      alpha: Math.random() * 0.28 + 0.12,
    }));

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onVisibility = () => {
      paused = document.hidden;
    };

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    let lastTick = 0;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (paused || now - lastTick < 34) return;
      lastTick = now;

      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, width, height);

      const dotColor = isDark ? "103, 232, 249" : "8, 122, 148";
      const lineColor = isDark ? "56, 189, 248" : "14, 116, 144";

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 26000 && distSq > 400) {
            p.x += dx * 0.004;
            p.y += dy * 0.004;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${dotColor}, ${isDark ? p.alpha : p.alpha * 0.55})`;
        ctx.fill();

        for (let j = i + 1; j < points.length; j++) {
          const q = points[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 21000) {
            const opacity = (1 - Math.sqrt(d2) / 145) * (isDark ? 0.1 : 0.06);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineColor}, ${opacity})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [canvasEnabled]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="atelier-grid-bg absolute inset-0 opacity-55 dark:opacity-50"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 65% at 50% 25%, black 15%, transparent 90%)",
          maskImage:
            "radial-gradient(ellipse 80% 65% at 50% 25%, black 15%, transparent 90%)",
        }}
      />

      <div
        className="absolute -top-48 -right-40 w-[640px] h-[640px] rounded-full opacity-25 dark:opacity-20"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--primary) 34%, transparent) 0%, transparent 68%)",
        }}
      />

      {canvasEnabled && <canvas ref={canvasRef} className="absolute inset-0" />}
    </div>
  );
}
