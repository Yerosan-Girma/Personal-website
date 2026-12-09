import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import { Menu, X, FileText, Command } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenResume: () => void;
  onOpenCommand?: () => void;
}

const navLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export function Navbar({ onOpenResume, onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const lastScrollY = useRef(0);

  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage =
    location.pathname === "/" ||
    location.pathname === "/portfolio" ||
    location.pathname === "/home";

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      if (menuOpen) {
        setHidden(false);
        return;
      }
      if (y < 140) {
        setHidden(false);
      } else if (y > lastScrollY.current + 12) {
        setHidden(true);
      } else if (y < lastScrollY.current - 12) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!isHomePage) {
      setActive(location.pathname.startsWith("/projects") ? "projects" : "home");
      return;
    }

    const observers: IntersectionObserver[] = [];
    const allIds = ["home", ...navLinks.map((l) => l.id)];
    allIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { threshold: 0.12, rootMargin: "-72px 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [isHomePage, location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevBtn = toggleBtnRef.current;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        prevBtn?.focus();
        return;
      }
      if (e.key === "Tab" && sheetRef.current) {
        const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    const firstBtn = sheetRef.current?.querySelector<HTMLElement>("button");
    firstBtn?.focus();
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    if (!isHomePage) {
      navigate(id === "home" ? "/" : `/#${id}`);
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    } else if (id === "home") {
      window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${
          hidden ? "-translate-y-full focus-within:translate-y-0" : "translate-y-0"
        }`}
      >
        <div
          className={`transition-colors duration-300 ${
            scrolled || menuOpen
              ? "bg-background/90 backdrop-blur-md border-b border-border"
              : "bg-transparent border-b border-transparent"
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
            <button
              type="button"
              onClick={() => scrollTo("home")}
              className="inline-flex items-center gap-2.5 min-h-[44px] md:min-h-0 px-1.5 py-1 rounded-lg cursor-pointer group shrink-0"
            >
              <span className="font-mono text-base font-bold text-foreground tracking-tight whitespace-nowrap">
                YG<span className="text-primary">·</span>
              </span>
              <span className="hidden lg:inline-block font-mono text-xs font-medium text-ink-muted group-hover:text-foreground transition-colors whitespace-nowrap">
                Full-Stack Developer
              </span>
              <span className="sr-only">Yerosan Girma — back to top</span>
            </button>

            <nav
              className="hidden md:flex items-center gap-0.5 px-1.5 py-1 rounded-full border border-border bg-surface/80 backdrop-blur-sm"
              aria-label="Primary"
            >
              {navLinks.map((link) => {
                const isCurrent = active === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className={`relative px-3.5 h-8 rounded-full font-mono text-xs font-semibold tracking-wide transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                      isCurrent
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "text-ink-secondary hover:text-foreground"
                    }`}
                    aria-current={isCurrent ? "true" : undefined}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            <div className="hidden md:flex items-center gap-2 shrink-0">
              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="hidden lg:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg border border-border bg-surface text-xs font-mono text-ink-muted hover:text-foreground hover:border-border-strong transition-colors cursor-pointer"
                  aria-label="Open command palette"
                  title="Command palette (Ctrl+K / Cmd+K)"
                >
                  <Command size={12} aria-hidden="true" />
                  <span>K</span>
                </button>
              )}
              <ThemeToggle />
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-border bg-surface text-foreground text-xs font-mono font-bold tracking-wide hover:border-primary/60 hover:text-primary transition-colors cursor-pointer"
              >
                <FileText size={13} aria-hidden="true" />
                <span>CV</span>
              </button>
            </div>

            <div className="flex md:hidden items-center gap-2">
              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="w-11 h-11 rounded-lg border border-border bg-surface flex items-center justify-center text-foreground hover:text-primary transition-colors cursor-pointer"
                  aria-label="Open quick navigation"
                >
                  <Command size={16} aria-hidden="true" />
                </button>
              )}
              <ThemeToggle />
              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="w-11 h-11 rounded-lg border border-border bg-surface flex items-center justify-center text-foreground transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </div>
        </div>

        {menuOpen && (
          <div
            ref={sheetRef}
            id="mobile-menu"
            className="md:hidden fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] bg-background/97 backdrop-blur-2xl border-t border-border flex flex-col justify-between px-6 pt-8 pb-[max(2.5rem,env(safe-area-inset-bottom))] z-40 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => scrollTo("home")}
                className={`text-left min-h-[52px] px-3 rounded-xl flex items-center justify-between text-xl font-display font-bold tracking-tight transition-colors cursor-pointer ${
                  active === "home"
                    ? "bg-surface text-primary border border-border"
                    : "text-foreground hover:text-primary"
                }`}
              >
                <span>Home</span>
                <span className="font-mono text-xs text-ink-muted">00</span>
              </button>
              {navLinks.map((link, idx) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={`text-left min-h-[52px] px-3 rounded-xl flex items-center justify-between text-xl font-display font-bold tracking-tight transition-colors cursor-pointer ${
                    active === link.id
                      ? "bg-surface text-primary border border-border"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-ink-muted">0{idx + 1}</span>
                </button>
              ))}
            </div>

            <div className="pt-6 border-t border-border flex flex-col gap-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full min-h-[48px] rounded-xl bg-primary text-primary-foreground font-bold text-sm flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-colors"
              >
                <FileText size={16} aria-hidden="true" />
                <span>View CV</span>
              </button>
              <div className="flex items-center justify-center gap-2 text-xs font-mono text-ink-muted">
                <span>Addis Ababa, Ethiopia</span>
                <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald inline-block" />
                <span>Open to work</span>
              </div>
            </div>
          </div>
        )}
      </header>

      {menuOpen && (
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 md:hidden z-[45] cursor-default"
          aria-label="Close menu"
        />
      )}
    </>
  );
}
