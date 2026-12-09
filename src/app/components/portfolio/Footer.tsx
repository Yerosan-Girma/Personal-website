import { Link, useLocation, useNavigate } from "react-router";

const footerLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage =
    location.pathname === "/" ||
    location.pathname === "/portfolio" ||
    location.pathname === "/home";

  const scrollTo = (id: string) => {
    if (!isHomePage) {
      navigate(`/#${id}`);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <footer className="border-t border-border py-10 sm:py-12 pb-20 sm:pb-12 relative overflow-hidden bg-surface-sunken/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-8 text-left">
          {/* Visible Brand Monogram & Identity */}
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo("home")}
              aria-label="Back to top"
              className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary/20 via-surface to-surface-sunken border border-primary/50 flex items-center justify-center font-mono text-base font-extrabold text-foreground tracking-tight shadow-[0_0_20px_-6px_color-mix(in_oklch,var(--primary)_60%,transparent)] hover:border-primary transition-colors cursor-pointer shrink-0"
            >
              YG<span className="text-primary">.</span>
            </button>
            <div className="min-w-0">
              <p className="font-display font-bold text-foreground tracking-tight text-lg leading-tight">
                Yerosan Girma
              </p>
              <p className="font-mono text-xs font-medium text-ink-muted mt-0.5 truncate">
                Full-Stack Developer · Addis Ababa, Ethiopia
              </p>
            </div>
          </div>

          {/* Responsive Navigation Grid (2-col on tiny mobile, 3-col on mobile, inline flex on desktop) */}
          <nav aria-label="Footer navigation" className="w-full md:w-auto">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary mb-2.5 md:hidden">
              Navigate
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-x-6 gap-y-1">
              {footerLinks.map(({ label, id }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(id)}
                  className="text-left min-h-[40px] sm:min-h-0 flex items-center text-sm font-semibold text-ink-secondary hover:text-primary transition-colors cursor-pointer"
                >
                  {label}
                </button>
              ))}
              <Link
                to="/projects"
                className="text-left min-h-[40px] sm:min-h-0 flex items-center text-sm font-semibold text-ink-secondary hover:text-primary transition-colors"
              >
                More Projects
              </Link>
            </div>
          </nav>
        </div>

        <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono font-medium text-ink-muted">
          <p>© {new Date().getFullYear()} Yerosan Girma. All rights reserved.</p>
          <p>Built with React · TypeScript · Tailwind CSS · Vite</p>
        </div>
      </div>
    </footer>
  );
}
