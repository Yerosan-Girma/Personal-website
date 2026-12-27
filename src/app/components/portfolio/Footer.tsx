import { Link, useLocation, useNavigate } from "react-router";
import { Magnetic } from "./Magnetic";
import { FadeIn, SlideUp } from "./Reveal";
import { scrollToSection } from "../../utils/springPhysics";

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
    scrollToSection(id);
  };

  return (
    <footer className="mt-8 border-t border-border py-10 sm:py-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pb-14 lg:pb-12 relative overflow-hidden bg-surface-sunken/85">
      <div className="w-full mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
        <SlideUp className="flex flex-col md:flex-row md:items-center justify-between gap-5 sm:gap-7 mb-7 text-left">
          <div className="flex items-center gap-3.5">
            <Magnetic strength={0.26}>
              <button
                type="button"
                onClick={() => scrollTo("home")}
                aria-label="YG. Back to top"
                className="w-11 h-11 sm:w-10 sm:h-10 rounded-xl bg-surface-raised border border-border-strong flex items-center justify-center font-mono text-sm font-bold text-foreground tracking-tight hover:border-primary hover:-rotate-3 active:scale-[0.95] transition-all cursor-pointer shrink-0"
              >
                YG<span className="text-primary">.</span>
              </button>
            </Magnetic>
            <div className="min-w-0">
              <p className="font-display font-bold text-foreground tracking-tight text-lg sm:text-xl leading-tight">
                Yerosan Girma
              </p>
              <p className="font-mono text-sm sm:text-xs font-medium text-ink-secondary mt-0.5">
                Full-Stack Developer · Ethiopia
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="w-full md:w-auto">
            <p className="font-mono text-sm sm:text-xs font-bold uppercase tracking-[0.16em] text-primary mb-2 md:hidden">
              Navigate
            </p>
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-x-6 gap-y-1">
              {footerLinks.map(({ label, id }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(id)}
                  className="text-left min-h-11 lg:min-h-0 flex items-center text-[15px] sm:text-sm font-medium text-ink-secondary hover:text-primary active:scale-[0.97] transition-all cursor-pointer"
                >
                  {label}
                </button>
              ))}
              <Link
                to="/projects"
                className="text-left min-h-11 lg:min-h-0 flex items-center text-[15px] sm:text-sm font-medium text-ink-secondary hover:text-primary active:scale-[0.97] transition-all"
              >
                More Projects
              </Link>
            </div>
          </nav>
        </SlideUp>

        <FadeIn
          delay={80}
          className="pt-6 border-t border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:pr-16 text-sm sm:text-xs font-mono font-medium text-ink-secondary"
        >
          <p>© {new Date().getFullYear()} Yerosan Girma. All rights reserved.</p>
          <p>Built with React · TypeScript · Tailwind CSS · Vite</p>
        </FadeIn>
      </div>
    </footer>
  );
}
