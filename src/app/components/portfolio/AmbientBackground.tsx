import { useEffect, useRef, useState } from "react";
import heroBackdrop from "../image/hero-backdrop.svg";

/**
 * AmbientBackground — premium animated background system.
 * Canvas: two slow-moving radial gradient orbs (cyan / violet) + a sparse dot field + subtle grid pattern.
 * Effects: gentle particle drift, subtle glow halo, soft scintillation.
 * Disabled under prefers-reduced-motion and on viewports < 480px.
 * A subtle CSS grain overlay is always rendered (static, no cost).
 */
export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 479px)").matches;
    setEnabled(!reduced && !small);

    const onMotionChange = (e: MediaQueryListEvent) => setEnabled(!e.matches);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", onMotionChange);
    return () => mq.removeEventListener("change", onMotionChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = 0;
    let height = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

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
    window.addEventListener("resize", resize);

    // Sparse dot field
    const dotCount = Math.min(80, Math.floor((width * height) / 24000));
    const dots = Array.from({ length: dotCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.3 + 0.3,
      speed: Math.random() * 0.15 + 0.03,
      phase: Math.random() * Math.PI * 2,
      wobble: Math.random() * 0.4 + 0.2,
    }));

    // Two ambient orbs with enhanced glow
    const orbs = [
      {
        // cyan — upper left drift with halo
        color: [34, 211, 238] as const,
        radius: 0.45,
        center: { x: 0.25, y: 0.2 },
        amp: { x: 0.07, y: 0.06 },
        speed: 0.08,
        alpha: 0.13,
        haloAlpha: 0.04,
      },
      {
        // violet — lower right drift with halo
        color: [139, 92, 246] as const,
        radius: 0.52,
        center: { x: 0.80, y: 0.80 },
        amp: { x: 0.08, y: 0.07 },
        speed: 0.055,
        alpha: 0.11,
        haloAlpha: 0.03,
      },
    ];

    const start = performance.now();

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);

      // Draw main orbs with halos
      for (const orb of orbs) {
        const cx = (orb.center.x + Math.sin(t * orb.speed) * orb.amp.x) * width;
        const cy = (orb.center.y + Math.cos(t * orb.speed * 1.3) * orb.amp.y) * height;
        const r = orb.radius * Math.max(width, height) * 0.55;

        // Outer halo (soft glow)
        const haloGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 1.3);
        haloGrad.addColorStop(0, `rgba(${orb.color[0]}, ${orb.color[1]}, ${orb.color[2]}, ${orb.haloAlpha})`);
        haloGrad.addColorStop(0.5, `rgba(${orb.color[0]}, ${orb.color[1]}, ${orb.color[2]}, ${orb.haloAlpha * 0.5})`);
        haloGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = haloGrad;
        ctx.fillRect(0, 0, width, height);

        // Core orb gradient
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, `rgba(${orb.color[0]}, ${orb.color[1]}, ${orb.color[2]}, ${orb.alpha})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Dot field — gentle upward drift with dynamic scintillation
      for (const d of dots) {
        d.y -= d.speed;
        if (d.y < -4) {
          d.y = height + 4;
          d.x = Math.random() * width;
        }

        // Enhanced twinkle with wobble
        const baseTwinkle = 0.3 + 0.7 * Math.abs(Math.sin(t * 0.6 + d.phase));
        const wobbleTwinkle = 1 + d.wobble * Math.sin(t * 1.1 + d.phase);
        const tw = baseTwinkle * wobbleTwinkle;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r * (0.8 + 0.2 * Math.sin(t * 0.9 + d.phase)), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(190, 210, 230, ${0.18 * Math.min(tw, 1)})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [enabled]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-background transition-colors duration-300"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <img
          src={heroBackdrop}
          alt=""
          className="bg-image-drift w-full h-full object-cover object-center opacity-[0.06] dark:opacity-[0.22] select-none"
        />
      </div>
      {enabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10"
        />
      )}
      <div className="grain-overlay" aria-hidden="true" />
    </>
  );
}
