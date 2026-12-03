import { Link, useLocation, useNavigate } from "react-router";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const socials = [
  { icon: Github, href: "https://github.com/Yerosan-Girma", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/yerosan-girma-30005b37a", label: "LinkedIn" },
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
    <footer className="border-t border-border-subtle py-10 sm:py-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-8 sm:gap-12 items-start mb-8">
          {/* Brand */}
          <div>
            <p className="font-display font-bold text-slate-950 dark:text-white tracking-tight text-lg mb-1">
              Yerosan Girma
            </p>
            <p className="font-mono text-xs font-medium text-slate-700 dark:text-slate-300 mb-4">
              Full-Stack Developer · Addis Ababa, Ethiopia
            </p>
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={s.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="w-9 h-9 rounded-lg border border-border bg-surface flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-400 hover:border-cyan-500/60 dark:hover:border-cyan-400/50 transition-colors cursor-pointer"
                  aria-label={s.label}
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-400 mb-3">Navigate</p>
            <div className="flex flex-col gap-1.5">
              {footerLinks.map(({ label, id }) => (
                <button
                  key={id}
                  onClick={() => scrollTo(id)}
                  className="text-left text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors cursor-pointer"
                >
                  {label}
                </button>
              ))}
              <Link
                to="/projects"
                className="text-left text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors"
              >
                More Projects
              </Link>
            </div>
          </div>

          {/* Back to top */}
          <div>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-slate-800 dark:text-slate-200 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>

        <div className="pt-5 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono font-medium text-slate-600 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Yerosan Girma. All rights reserved.</p>
          <p>Built with React · TypeScript · Tailwind CSS · Vite</p>
        </div>
      </div>
    </footer>
  );
}
