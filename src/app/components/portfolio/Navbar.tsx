import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import { AnimatePresence, m } from "motion/react";
import { ArrowUp, Menu, X, FileText, Command } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { InstallAppButton } from "../pwa/InstallAppButton";
import { InstallInstructions } from "../pwa/InstallInstructions";
import { Magnetic } from "./Magnetic";
import { scrollToSection, scrollToTopSmooth, whenSectionsReady } from "../../utils/springPhysics";
import { acquireModalLock } from "../../utils/modalLock";
import { EASE_SMOOTH, useAnimationProfile } from "./Reveal";

interface NavbarProps {
  onOpenCommand?: () => void;
}

const navLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Resume", id: "resume", isRoute: true },
  { label: "Contact", id: "contact" },
];
const mobileLinks = [{ label: "Home", id: "home", isRoute: false }, ...navLinks];
const sectionIds = mobileLinks.filter((link) => !link.isRoute).map((link) => link.id);

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const showInstallHelp = () => {
    if (menuOpen) toggleBtnRef.current?.focus({ preventScroll: true });
    setMenuOpen(false);
    setHelpOpen(true);
  };
  const [active, setActive] = useState("home");
  const { reducedMotion } = useAnimationProfile();

  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const pendingScrollRef = useRef<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage =
    location.pathname === "/" ||
    location.pathname === "/portfolio" ||
    location.pathname === "/home";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setShowTop(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHomePage) {
      if (location.pathname === "/resume") {
        setActive("resume");
      } else if (location.pathname.startsWith("/projects")) {
        setActive("projects");
      } else {
        setActive("home");
      }
      return;
    }

    // Cache section offsets, then update the active indicator without layout reads
    // on every scroll frame. ResizeObserver refreshes positions as content loads.
    let frame = 0;
    let sections: HTMLElement[] = [];
    let positions: { id: string; top: number }[] = [];
    let viewportHeight = window.innerHeight;
    let pageHeight = 0;
    let resizeObserver: ResizeObserver | undefined;
    const sync = () => {
      frame = 0;
      const activationLine = window.scrollY + Math.min(180, Math.max(100, viewportHeight * 0.25));
      let current = positions[0]?.id ?? "home";
      for (const section of positions) {
        if (section.top > activationLine) break;
        current = section.id;
      }
      if (window.scrollY + viewportHeight >= pageHeight - 12 && positions.length) {
        current = positions[positions.length - 1].id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(sync);
    };
    const measure = () => {
      const scrollTop = window.scrollY;
      positions = sections.map((section) => ({ id: section.id, top: section.getBoundingClientRect().top + scrollTop }));
      viewportHeight = window.innerHeight;
      pageHeight = document.documentElement.scrollHeight;
      schedule();
    };
    const cancel = whenSectionsReady(() => {
      sections = sectionIds.map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      measure();
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(measure);
        sections.forEach((section) => resizeObserver?.observe(section));
      }
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", measure, { passive: true });
    });

    return () => {
      cancel?.();
      resizeObserver?.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [isHomePage, location.pathname]);

  useEffect(() => {
    if (!menuOpen) {
      if (pendingScrollRef.current) {
        const targetId = pendingScrollRef.current;
        pendingScrollRef.current = null;
        scrollToSection(targetId);
      }
      return;
    }
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnResize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnResize);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        toggleBtnRef.current?.focus({ preventScroll: true });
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
    const releaseLock = acquireModalLock();
    const firstBtn = sheetRef.current?.querySelector<HTMLElement>("button");
    firstBtn?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", closeOnResize);
      releaseLock();
    };
  }, [menuOpen]);

  const scrollTo = (id: string, isRoute?: boolean) => {
    setMenuOpen(false);
    if (isRoute) {
      navigate(`/${id}`);
    } else if (!isHomePage) {
      navigate(id === "home" ? "/" : `/#${id}`);
    } else if (menuOpen) {
      pendingScrollRef.current = id;
      toggleBtnRef.current?.focus({ preventScroll: true });
    } else {
      scrollToSection(id);
    }
  };

  return (
    <>
      <header className="fixed top-[var(--safe-top)] lg:pt-3 left-[env(safe-area-inset-left)] right-[env(safe-area-inset-right)] lg:inset-x-6 z-50 pointer-events-none">
        <div
          aria-hidden="true"
          className="hidden lg:block fixed top-0 inset-x-0 h-14 bg-gradient-to-b from-background/95 via-background/70 to-transparent -z-10 pointer-events-none"
        />
        <div className={`w-full mx-auto pointer-events-auto max-lg:border-b transition-colors duration-200 ${scrolled || menuOpen ? "max-lg:bg-background max-lg:border-border" : "max-lg:border-transparent"}`}>
          <div
            className={`mobile-container h-[67px] lg:h-[60px] lg:px-6 lg:rounded-[18px] lg:border transition-shadow duration-200 flex items-center justify-between gap-1 sm:gap-3 lg:backdrop-blur-xl ${
              scrolled || menuOpen
                ? "lg:bg-surface lg:border-border-strong lg:shadow-[var(--lift-3),var(--edge-light)]"
                : "lg:bg-surface/96 lg:border-border lg:shadow-[var(--lift-2),var(--edge-light)]"
            }`}
          >
            {/* Brand Mark */}
            <button
              type="button"
              onClick={() => scrollTo("home")}
              aria-label="YG. Yerosan Girma — back to top"
              className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 min-h-[44px] lg:min-h-0 lg:px-1 py-1 rounded-xl cursor-pointer group lg:shrink-0"
            >
              <span className="w-8 h-8 shrink-0 rounded-lg lg:bg-surface-raised lg:border border-border-strong flex items-center justify-center font-mono text-xl lg:text-xs font-bold text-foreground tracking-tight group-hover:border-primary group-hover:-rotate-3 group-hover:scale-105 transition-all duration-200">
                YG<span className="text-primary">.</span>
              </span>
              <span className="lg:font-display text-[clamp(0.9375rem,4.6vw,1.125rem)] lg:text-[17px] font-bold text-foreground tracking-tight text-left leading-tight">
                Yerosan Girma
              </span>
            </button>

            {/* Center Editorial Links with Sliding Active Indicator */}
            <nav
              className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-7"
              aria-label="Primary"
            >
              {navLinks.map((link) => {
                const isCurrent = active === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id, link.isRoute)}
                    className={`relative py-1.5 text-[14px] tracking-tight transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                      isCurrent
                        ? "font-bold text-foreground"
                        : "font-semibold text-ink-secondary hover:text-foreground nav-link-line"
                    }`}
                    aria-current={isCurrent ? "true" : undefined}
                  >
                    <span>{link.label}</span>
                    {isCurrent && (
                      <m.span
                        layoutId="desktop-nav-active"
                        transition={
                          reducedMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 380, damping: 32 }
                        }
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-primary"
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <span className="hidden xl:inline-flex items-center gap-2 h-8 px-3 rounded-full border border-border bg-surface-sunken/80 font-mono text-[11px] font-medium text-ink-secondary whitespace-nowrap">
                <span className="relative flex h-1.5 w-1.5 shrink-0" aria-hidden="true">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-emerald opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-emerald" />
                </span>
                <span>Open to opportunities</span>
              </span>

              {onOpenCommand && (
                <button
                  type="button"
                  onClick={onOpenCommand}
                  className="hidden lg:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-xl border border-border-strong bg-surface-sunken text-[11px] font-mono font-semibold text-ink-secondary hover:text-foreground hover:border-primary/50 active:scale-[0.96] transition-all cursor-pointer"
                  aria-label="Open command palette"
                  title="Command palette (Ctrl+K / Cmd+K)"
                >
                  <Command size={12} aria-hidden="true" />
                  <span>K</span>
                </button>
              )}

              <InstallAppButton onHelp={showInstallHelp} />
              <ThemeToggle className="!rounded-full !w-9 !h-9" />

              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={() => navigate("/resume")}
                  aria-label="View CV"
                  className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border border-border-strong bg-surface-raised/80 text-foreground text-xs font-mono font-bold tracking-wide hover:border-primary hover:text-primary active:scale-[0.96] transition-all cursor-pointer"
                >
                  <FileText size={13} aria-hidden="true" />
                  <span>CV</span>
                </button>
              </Magnetic>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center -mr-2.5 shrink-0">
              {showTop && !menuOpen && (
                <button
                  type="button"
                  onClick={scrollToTopSmooth}
                  aria-label="Back to top"
                  className="w-11 h-11 rounded-full text-primary flex items-center justify-center transition-transform duration-150 cursor-pointer active:scale-95"
                >
                  <ArrowUp size={18} strokeWidth={2.5} aria-hidden="true" />
                </button>
              )}
              <ThemeToggle className="!border-0 !bg-transparent !rounded-full !w-11 !h-11 [&>svg]:size-5" />
              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="w-11 h-11 rounded-full flex items-center justify-center text-foreground transition duration-150 cursor-pointer active:scale-95"
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                aria-controls={menuOpen ? "mobile-menu" : undefined}
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* The menu extends the same surface as the mobile header. */}
        <AnimatePresence>
          {menuOpen && (
            <m.div
              key="mobile-menu"
              id="mobile-menu"
              initial={reducedMotion ? false : { opacity: 0.92, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reducedMotion ? 0 : -6, pointerEvents: "none" }}
              transition={{ duration: reducedMotion ? 0 : 0.18, ease: EASE_SMOOTH }}
              className="lg:hidden pointer-events-auto border-b border-border bg-background max-h-[calc(100dvh-68px-var(--safe-top))] overflow-y-auto overscroll-contain"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div ref={sheetRef} className="mobile-container flex flex-col gap-4 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
                <nav aria-label="Primary" className="flex flex-col gap-1">
                  {mobileLinks.map((link, idx) => (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => scrollTo(link.id, link.isRoute)}
                      aria-current={active === link.id ? "true" : undefined}
                      style={{ animationDelay: `${idx * 32}ms` }}
                      className={`menu-link text-left min-h-12 flex items-center justify-between text-lg font-display font-bold tracking-tight transition duration-150 cursor-pointer active:scale-[0.98] ${
                        active === link.id
                          ? "text-primary"
                          : "text-foreground hover:text-primary"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-sm text-ink-muted tabular-nums">
                        0{idx}
                      </span>
                    </button>
                  ))}
                </nav>

                <div className="pt-3 border-t border-border grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      navigate("/resume");
                    }}
                    className="btn-primary w-full px-2 min-h-[48px] text-[15px] [&:not(:has(+.install-app))]:col-span-full"
                  >
                    <FileText size={15} aria-hidden="true" />
                    <span>View CV</span>
                  </button>

                  <InstallAppButton onHelp={showInstallHelp} />
                  {onOpenCommand && (
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onOpenCommand();
                      }}
                      className="col-span-full w-full min-h-[46px] rounded-full border border-border bg-surface-sunken text-ink-secondary hover:text-foreground font-mono text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-all"
                    >
                      <Command size={14} aria-hidden="true" />
                      <span>Quick Search</span>
                    </button>
                  )}

                  <div className="col-span-full flex flex-wrap items-center justify-center gap-2 pt-1 text-sm font-mono text-ink-muted">
                    <span>Ethiopia</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-emerald inline-block" />
                    <span>Open to opportunities</span>
                  </div>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>
      {helpOpen && <InstallInstructions onClose={() => setHelpOpen(false)} />}

      <AnimatePresence>
        {menuOpen && (
          <m.button
            key="mobile-backdrop"
            type="button"
            onClick={() => {
              setMenuOpen(false);
              toggleBtnRef.current?.focus({ preventScroll: true });
            }}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, pointerEvents: "none" }}
            transition={{ duration: reducedMotion ? 0 : 0.16 }}
            className="fixed inset-0 bg-black/55 lg:hidden z-[45] cursor-default"
            tabIndex={-1}
            aria-label="Close menu"
          />
        )}
      </AnimatePresence>
    </>
  );
}
