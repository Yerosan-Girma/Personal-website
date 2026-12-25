import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import { AnimatePresence, m } from "motion/react";
import { Menu, X, FileText, Command } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Magnetic } from "./Magnetic";
import { scrollToSection } from "../../utils/springPhysics";
import { acquireModalLock } from "../../utils/modalLock";
import { EASE_SMOOTH, useAnimationProfile } from "./Reveal";

interface NavbarProps {
  // onOpenResume?: () => void;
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

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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

    const observers: IntersectionObserver[] = [];
    const observed = new Set<string>();
    const allIds = ["home", ...navLinks.filter((l) => !l.isRoute).map((l) => l.id)];

    const attachMissing = () => {
      for (const id of allIds) {
        if (observed.has(id)) continue;
        const el = document.getElementById(id);
        if (!el) continue;
        observed.add(id);
        const obs = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) setActive(id);
          },
          { threshold: 0.1, rootMargin: "-92px 0px -55% 0px" }
        );
        obs.observe(el);
        observers.push(obs);
      }
    };

    attachMissing();

    let mutObs: MutationObserver | null = null;
    if (observed.size < allIds.length && typeof MutationObserver !== "undefined") {
      const target = document.getElementById("main-content") ?? document.body;
      mutObs = new MutationObserver(() => {
        attachMissing();
        if (observed.size >= allIds.length) {
          mutObs?.disconnect();
          mutObs = null;
        }
      });
      mutObs.observe(target, { childList: true, subtree: true });
    }

    return () => {
      mutObs?.disconnect();
      observers.forEach((o) => o.disconnect());
    };
  }, [isHomePage, location.pathname]);

  useEffect(() => {
    if (!menuOpen) {
      if (pendingScrollRef.current) {
        const targetId = pendingScrollRef.current;
        pendingScrollRef.current = null;
        const timerId = window.setTimeout(() => {
          requestAnimationFrame(() => scrollToSection(targetId));
        }, 60);
        return () => window.clearTimeout(timerId);
      }
      return;
    }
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
    const releaseLock = acquireModalLock();
    const firstBtn = sheetRef.current?.querySelector<HTMLElement>("button");
    firstBtn?.focus();
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      releaseLock();
    };
  }, [menuOpen]);

  const scrollTo = (id: string, isRoute?: boolean) => {
    if (isRoute) {
      setMenuOpen(false);
      navigate(`/${id}`);
      return;
    }
    if (menuOpen) {
      if (isHomePage) {
        pendingScrollRef.current = id;
        setMenuOpen(false);
        return;
      }
      setMenuOpen(false);
      navigate(id === "home" ? "/" : `/#${id}`);
      return;
    }
    if (!isHomePage) {
      navigate(id === "home" ? "/" : `/#${id}`);
      return;
    }
    scrollToSection(id);
  };

  return (
    <>
      <header className="fixed top-2.5 sm:top-3 inset-x-2 sm:inset-x-4 lg:inset-x-6 z-50 pointer-events-none">
        <div className="w-full mx-auto pointer-events-auto">
          <div
            className={`h-14 sm:h-[60px] px-3 sm:px-5 lg:px-6 rounded-[18px] border transition-shadow duration-200 flex items-center justify-between gap-2 sm:gap-3 backdrop-blur-xl ${
              scrolled || menuOpen
                ? "bg-surface border-border-strong shadow-[var(--lift-3),var(--edge-light)]"
                : "bg-surface/96 border-border shadow-[var(--lift-2),var(--edge-light)]"
            }`}
          >
            {/* Brand Mark */}
            <button
              type="button"
              onClick={() => scrollTo("home")}
              className="inline-flex items-center gap-2 sm:gap-2.5 min-h-[44px] md:min-h-0 px-1 py-1 rounded-xl cursor-pointer group shrink-0"
            >
              <span className="w-8 h-8 rounded-lg bg-surface-raised border border-border-strong flex items-center justify-center font-mono text-xs font-bold text-foreground tracking-tight group-hover:border-primary group-hover:-rotate-3 group-hover:scale-105 transition-all duration-200">
                YG<span className="text-primary">.</span>
              </span>
              <span className="font-display text-[15px] sm:text-[17px] font-bold text-foreground tracking-tight whitespace-nowrap">
                Yerosan Girma
              </span>
              <span className="sr-only">Yerosan Girma — back to top</span>
            </button>

            {/* Center Editorial Links with Animated Underline */}
            <nav
              className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-7"
              aria-label="Primary"
            >
              {navLinks.map((link) => {
                const isCurrent = active === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id, link.isRoute)}
                    className={`nav-link-line py-1 text-[14px] tracking-tight transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                      isCurrent
                        ? "font-bold text-foreground"
                        : "font-semibold text-ink-secondary hover:text-foreground"
                    }`}
                    aria-current={isCurrent ? "true" : undefined}
                  >
                    <span>{link.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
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
            <div className="flex md:hidden items-center gap-1.5 shrink-0">
              <ThemeToggle className="!rounded-full !w-11 !h-11" />
              <button
                ref={toggleBtnRef}
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="w-11 h-11 rounded-full border border-border bg-surface-raised/80 flex items-center justify-center text-foreground hover:border-border-strong transition-colors cursor-pointer"
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Detached Mobile Navigation Sheet */}
        <AnimatePresence>
          {menuOpen && (
            <m.div
              key="mobile-menu"
              id="mobile-menu"
              initial={reducedMotion ? false : { opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: reducedMotion ? 0 : 0.24, ease: EASE_SMOOTH }}
              className="md:hidden pointer-events-auto mt-2.5 mx-auto max-w-md rounded-[18px] border border-border-strong bg-surface shadow-[var(--lift-3),var(--edge-light)] p-4 max-h-[calc(100dvh-5.5rem)] overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <div ref={sheetRef} className="flex flex-col gap-3">
              <m.div
                initial={reducedMotion ? false : { opacity: 1 }}
                animate={{
                  opacity: 1,
                  transition: { staggerChildren: reducedMotion ? 0 : 0.035, delayChildren: 0.02 },
                }}
                className="flex flex-col gap-1"
              >
                <m.button
                  variants={
                    reducedMotion
                      ? undefined
                      : { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }
                  }
                  initial={reducedMotion ? false : "hidden"}
                  animate="visible"
                  transition={{ duration: 0.22, ease: EASE_SMOOTH }}
                  type="button"
                  onClick={() => scrollTo("home")}
                  className={`text-left min-h-[48px] px-3.5 rounded-xl flex items-center justify-between text-base font-display font-bold tracking-tight transition-colors cursor-pointer active:scale-[0.98] ${
                    active === "home"
                      ? "bg-surface-raised text-primary border border-border"
                      : "text-foreground hover:bg-surface-raised/50 hover:text-primary"
                  }`}
                >
                  <span>Home</span>
                  <span className="font-mono text-sm text-ink-muted tabular-nums">00</span>
                </m.button>
                {navLinks.map((link, idx) => (
                  <m.button
                    key={link.id}
                    variants={
                      reducedMotion
                        ? undefined
                        : { hidden: { opacity: 0, y: 8 }, visible: { opacity: 1, y: 0 } }
                    }
                    initial={reducedMotion ? false : "hidden"}
                    animate="visible"
                    transition={{
                      duration: 0.22,
                      delay: reducedMotion ? 0 : (idx + 1) * 0.035,
                      ease: EASE_SMOOTH,
                    }}
                    type="button"
                    onClick={() => scrollTo(link.id, link.isRoute)}
                    aria-current={active === link.id ? "true" : undefined}
                    className={`text-left min-h-[48px] px-3.5 rounded-xl flex items-center justify-between text-base font-display font-bold tracking-tight transition-colors cursor-pointer active:scale-[0.98] ${
                      active === link.id
                        ? "bg-surface-raised text-primary border border-border"
                        : "text-foreground hover:bg-surface-raised/50 hover:text-primary"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-sm text-ink-muted tabular-nums">
                      0{idx + 1}
                    </span>
                  </m.button>
                ))}
              </m.div>

              <div className="pt-3 border-t border-border flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/resume");
                  }}
                  className="btn-primary w-full min-h-[48px] text-[15px]"
                >
                  <FileText size={15} aria-hidden="true" />
                  <span>View CV</span>
                </button>

                {onOpenCommand && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenCommand();
                    }}
                    className="w-full min-h-[46px] rounded-full border border-border bg-surface-sunken text-ink-secondary hover:text-foreground font-mono text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-all"
                  >
                    <Command size={14} aria-hidden="true" />
                    <span>Quick Search</span>
                  </button>
                )}

                <div className="flex flex-wrap items-center justify-center gap-2 pt-1 text-sm font-mono text-ink-muted">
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

      <AnimatePresence>
        {menuOpen && (
          <m.button
            key="mobile-backdrop"
            type="button"
            onClick={() => setMenuOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs md:hidden z-[45] cursor-default"
            aria-label="Close menu"
          />
        )}
      </AnimatePresence>
    </>
  );
}
