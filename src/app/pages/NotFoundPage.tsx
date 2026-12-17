import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { SlideUp } from "../components/portfolio/Reveal";

export function NotFoundPage() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--primary) 38%, transparent) 0%, transparent 70%)",
        }}
      />

      <SlideUp immediate className="max-w-sm w-full relative z-10">
        <div className="text-center w-full p-8 rounded-2xl bg-surface border border-border-strong border-l-4 border-l-primary shadow-[var(--shadow-card)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
            Error 404
          </p>
          <h1 className="type-display font-display text-foreground mt-3">404</h1>
          <p className="text-sm text-ink-secondary mt-3 mb-7 leading-relaxed">
            The page you requested could not be located. It might have been moved or removed.
          </p>

          <Link
            to="/"
            className="w-full h-11 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors active:scale-[0.98]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Return to portfolio</span>
          </Link>
        </div>
      </SlideUp>
    </main>
  );
}

export default NotFoundPage;
