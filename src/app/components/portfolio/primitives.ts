/**
 * Shared component primitives — compact, consistent sizing.
 * Buttons: 38px desktop height (h-[38px]), 44px on touch (min-h-11 below sm).
 * Usage: combine with cursor-pointer and active:scale-[0.98].
 */

const btnBase =
  "inline-flex items-center justify-center gap-2 h-[40px] px-4 min-h-11 sm:min-h-0 rounded-lg font-semibold text-sm transition-colors duration-200 cursor-pointer active:scale-[0.98] whitespace-nowrap";

export const btn = {
  /** Accent-filled primary action */
  primary: `${btnBase} bg-cyan-600 hover:bg-cyan-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-[#06070B] font-bold shadow-md shadow-cyan-600/20`,
  /** Subtle border ghost */
  ghost: `${btnBase} border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800`,
  /** Quiet tertiary */
  quiet: `${btnBase} text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60`,
  /** Text-only link style button */
  text: "inline-flex items-center gap-1.5 text-sm font-bold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors cursor-pointer",
};

/** Small icon button (36px, 44px touch) */
export const iconBtn =
  "inline-flex items-center justify-center w-9 h-9 min-h-11 sm:min-h-0 sm:w-9 sm:h-9 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white hover:border-cyan-500/60 dark:hover:border-cyan-400/60 transition-colors cursor-pointer";

/** Mono eyebrow label */
export const eyebrowClass =
  "font-mono text-xs font-bold tracking-[0.18em] uppercase text-cyan-700 dark:text-cyan-400";
