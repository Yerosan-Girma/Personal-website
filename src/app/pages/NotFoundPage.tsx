import { ThemeToggle } from "../components/portfolio/ThemeToggle";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";

export function NotFoundPage() {
  return (
    <main className="min-h-svh bg-background text-foreground flex items-center justify-center p-6 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[420px] aspect-square rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--primary) 38%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="absolute top-6 right-6"><ThemeToggle /></div>
      <div className="page-enter max-w-sm w-full relative z-10">
        <div className="text-center w-full p-5 sm:p-8 rounded-2xl bg-surface border border-border-strong border-l-4 border-l-primary shadow-[var(--shadow-card)]">
          <p className="font-mono text-sm sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] text-ink-muted">
            Page not found
          </p>
          <h1 className="missing-number type-display font-display text-primary mt-3">404</h1>
          <p className="text-base sm:text-[15px] text-ink-secondary mt-3 mb-7 leading-relaxed">
            This link may be out of date. Head back to my portfolio or explore my projects.
          </p>

          <Link
            to="/"
            className="btn-primary w-full px-3 sm:px-7"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Return to portfolio</span>
          </Link>
          <Link to="/projects" className="btn-secondary w-full mt-3">Browse projects</Link>
        </div>
      </div>
    </main>
  );
}

export default NotFoundPage;
