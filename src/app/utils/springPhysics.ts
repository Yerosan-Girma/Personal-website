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

/** Wait only for the lazy section boundary, without polling for a guessed duration. */
export function whenSectionsReady(callback: () => void) {
  const placeholder = document.querySelector("[data-sections-loading]");
  const main = placeholder?.parentElement;
  if (!main || !placeholder) {
    callback();
    return;
  }

  const observer = new MutationObserver(() => {
    if (placeholder.isConnected) return;
    observer.disconnect();
    if (main.isConnected) callback();
  });
  observer.observe(main, { childList: true });
  return () => observer.disconnect();
}

export function scrollToSection(id: string) {
  const scroll = () => {
    const target = id === "home" ? 0 : document.getElementById(id);
    if (target == null) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior = reduced ? "instant" : "smooth";

    // Both Lenis and native scrollIntoView honor the fixed header's CSS scroll-padding.
    if (activeLenis && !reduced) {
      activeLenis.start();
      activeLenis.scrollTo(target, { duration: 0.7 });
    } else if (target === 0) {
      window.scrollTo({ top: 0, behavior });
    } else {
      target.scrollIntoView({ behavior });
    }
  };

  if (id === "home") scroll();
  else whenSectionsReady(scroll);
}

export function scrollToTopSmooth() {
  scrollToSection("home");
}
