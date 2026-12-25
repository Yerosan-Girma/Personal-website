export type SpringPreset = "follow" | "settle" | "soft" | "pop";

export interface SpringState {
  value: number;
  target: number;
  velocity: number;
  stiffness: number;
  damping: number;
}

const SPRING_PRESETS: Record<SpringPreset, { stiffness: number; damping: number }> = {
  follow: { stiffness: 900, damping: 50 },
  settle: { stiffness: 280, damping: 22 },
  soft: { stiffness: 260, damping: 24 },
  pop: { stiffness: 520, damping: 16 },
};

export function createSpring(initial = 0, preset: SpringPreset = "follow"): SpringState {
  const { stiffness, damping } = SPRING_PRESETS[preset];
  return {
    value: initial,
    target: initial,
    velocity: 0,
    stiffness,
    damping,
  };
}

/**
 * Sub-stepped 120Hz semi-implicit Euler spring integration matching reference physics.
 */
export function stepSpring(state: SpringState, dtSec: number): number {
  const clampedDt = Math.min(Math.max(dtSec, 0), 1 / 30);
  const substeps = Math.max(1, Math.ceil(clampedDt / (1 / 120)));
  const h = clampedDt / substeps;

  for (let i = 0; i < substeps; i++) {
    const accel = -state.stiffness * (state.value - state.target) - state.damping * state.velocity;
    state.velocity += accel * h;
    state.value += state.velocity * h;
  }
  return state.value;
}

export function isSpringSettled(state: SpringState, epsilon = 0.01): boolean {
  return Math.abs(state.value - state.target) < epsilon && Math.abs(state.velocity) < epsilon;
}

// Shared Lenis smooth-scroll controller so nav/CTA clicks never fight Lenis
export interface LenisController {
  scrollTo: (
    target: HTMLElement | number | string,
    options?: { offset?: number; duration?: number; immediate?: boolean }
  ) => void;
  raf: (t: number) => void;
  destroy: () => void;
  stop: () => void;
  start: () => void;
}

let activeLenis: LenisController | null = null;

export function registerLenisController(instance: LenisController | null) {
  activeLenis = instance;
}

export function scrollToSection(id: string) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (id === "home") {
    if (activeLenis && !reduced) {
      activeLenis.start();
      activeLenis.scrollTo(0, { duration: 1.1 });
      return;
    }
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  if (activeLenis && !reduced) {
    activeLenis.start();
    activeLenis.scrollTo(el, { offset: -84, duration: 1.1 });
    return;
  }

  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80);
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

export function scrollToTopSmooth() {
  scrollToSection("home");
}
