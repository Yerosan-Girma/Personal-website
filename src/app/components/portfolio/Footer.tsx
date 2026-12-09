import { Link, useLocation, useNavigate } from "react-router";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/Yerosan-Girma", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/yerosan-girma-30005b37a",
    label: "LinkedIn",
  },
  { icon: Mail, href: "mailto:yerosang463@gmail.com", label: "Email" },
];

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
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-border py-12 sm:py-14 relative overflow-hidden bg-surface-sunken/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-8 sm:gap-12 items-start mb-10 text-left">
          <div>
            <p className="font-display font-bold text-foreground tracking-tight text-xl mb-1">
              Yerosan Girma
            </p>
            <p className="font-mono text-xs font-medium text-ink-muted mb-5">
              Full-Stack Developer · Addis Ababa, Ethiopia
            </p>
            <div className="flex items-center gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="w-11 h-11 md:w-9 md:h-9 rounded-lg border border-border bg-surface flex items-center justify-center text-ink-secondary hover:text-primary hover:border-primary/50 transition-colors cursor-pointer"
                  aria-label={s.label}
                >
                  <s.icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-primary mb-3">
              Navigate
            </p>
            <div className="flex flex-col gap-2">
              {footerLinks.map(({ label, id }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(id)}
                  className="text-left min-h-[36px] md:min-h-0 text-sm font-semibold text-ink-secondary hover:text-primary transition-colors cursor-pointer"
                >
                  {label}
                </button>
              ))}
              <Link
                to="/projects"
                className="text-left min-h-[36px] md:min-h-0 flex items-center text-sm font-semibold text-ink-secondary hover:text-primary transition-colors"
              >
                More Projects
              </Link>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 min-h-[44px] md:min-h-0 px-3 py-1.5 rounded-lg border border-border bg-surface font-mono text-xs font-bold text-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono font-medium text-ink-muted">
          <p>© {new Date().getFullYear()} Yerosan Girma. All rights reserved.</p>
          <p>Built with React · TypeScript · Tailwind CSS · Vite</p>
        </div>
      </div>
    </footer>
  );
}
