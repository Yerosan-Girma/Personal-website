import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { motion } from "motion/react";

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-background dark:bg-[#0A0A0F] text-foreground flex items-center justify-center p-6 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-cyan-500/[0.07] dark:bg-cyan-500/[0.06] rounded-full blur-[140px] pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="text-center max-w-sm w-full p-8 rounded-2xl bg-surface dark:bg-white/[0.02] border border-border relative z-10"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          Error 404
        </p>
        <h1 className="type-display font-display text-foreground mt-3">404</h1>
        <p className="text-sm text-muted-foreground mt-3 mb-7 leading-relaxed">
          The page you requested could not be located. It might have been moved or removed.
        </p>

        <Link to="/" className="inline-block w-full">
          <button className="w-full h-[38px] min-h-[44px] sm:min-h-0 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-[#06070B] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors active:scale-[0.98]">
            <ArrowLeft size={15} />
            <span>Return to portfolio</span>
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
