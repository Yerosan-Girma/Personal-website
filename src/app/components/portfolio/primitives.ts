/**
 * Shared component primitives — compact, consistent sizing.
 * Buttons: 38px desktop height (h-[38px]), 44px on touch (min-h-11 below sm).
 * Usage: combine with cursor-pointer and active:scale-[0.98].
 */

const btnBase =
  "inline-flex items-center justify-center gap-2 h-[38px] px-4 min-h-11 sm:min-h-0 rounded-lg font-medium text-sm transition-colors duration-200 cursor-pointer active:scale-[0.98] whitespace-nowrap";

export const btn = {
  /** Accent-filled primary action */
  primary: `${btnBase} bg-cyan-500 text-[#06070B] hover:bg-cyan-400 font-semibold`,
  /** Subtle border ghost */
  ghost: `${btnBase} border border-border text-foreground hover:bg-surface-raised dark:hover:bg-white/[0.06]`,
  /** Quiet tertiary */
  quiet: `${btnBase} text-muted-foreground hover:text-foreground hover:bg-surface-raised dark:hover:bg-white/[0.05]`,
  /** Text-only link style button */
  text: "inline-flex items-center gap-1.5 text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors cursor-pointer",
};

/** Small icon button (36px, 44px touch) */
export const iconBtn =
  "inline-flex items-center justify-center w-9 h-9 min-h-11 sm:min-h-0 sm:w-9 sm:h-9 rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-cyan-400/60 dark:hover:border-cyan-400/50 transition-colors cursor-pointer";

/** Mono eyebrow label */
export const eyebrowClass =
  "font-mono text-[11px] tracking-[0.18em] uppercase text-muted-foreground";
