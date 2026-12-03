import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, FileText } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface NavbarProps {
  onOpenResume: () => void;
}

const navLinks = [
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
];

export function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const sheetRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage =
    location.pathname === "/" ||
    location.pathname === "/portfolio" ||
    location.pathname === "/home";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy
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
        { threshold: 0.15, rootMargin: "-72px 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [isHomePage, location.pathname]);

  // Escape + focus handling
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      // Simple focus trap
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
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "bg-background/90 dark:bg-[#060913]/90 backdrop-blur-xl border-b border-border shadow-sm"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between h-14">
          {/* Monogram + name */}
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-2.5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-400 rounded-lg"
            aria-label="Yerosan Girma — back to top"
          >
            <span className="font-mono text-base font-extrabold text-slate-950 dark:text-white tracking-tight">
              YG<span className="text-cyan-600 dark:text-cyan-400">·</span>
            </span>
            <span className="hidden sm:block text-xs font-semibold text-slate-700 dark:text-slate-300 font-mono tracking-wide">
              Full-Stack Developer
            </span>
          </button>

          {/* Desktop links — mono, with scroll-spy indicator */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
            {navLinks.map((link) => {
              const isCurrent = active === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`relative px-3.5 h-9 rounded-lg font-mono text-[13px] font-semibold tracking-wide transition-colors duration-200 cursor-pointer ${
                    isCurrent
                      ? "text-cyan-700 dark:text-cyan-400 font-bold"
                      : "text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                  }`}
                  aria-current={isCurrent ? "true" : undefined}
                >
                  {link.label}
                  {isCurrent && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-px left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-600 dark:bg-cyan-400"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right cluster */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-border bg-surface text-slate-900 dark:text-white text-xs font-mono font-bold tracking-wide hover:border-cyan-500/60 dark:hover:border-cyan-400/50 hover:text-cyan-700 dark:hover:text-cyan-400 transition-colors cursor-pointer"
            >
              <FileText size={13} />
              <span>CV</span>
            </button>
          </div>

          {/* Mobile actions */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-11 h-11 rounded-lg flex items-center justify-center text-foreground focus-visible:outline-2 focus-visible:outline-cyan-400 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile slide-down sheet */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              ref={sheetRef}
              id="mobile-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="md:hidden fixed inset-x-0 top-14 h-[calc(100dvh-3.5rem)] bg-background/97 dark:bg-[#0A0A0F]/97 backdrop-blur-2xl border-t border-border-subtle flex flex-col justify-between px-6 pt-8 pb-10 z-40 overflow-y-auto"
              role="dialog"
              aria-label="Navigation menu"
            >
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => scrollTo("home")}
                  className={`text-left min-h-[52px] px-1 rounded-lg flex items-center justify-between text-lg font-medium tracking-tight transition-colors cursor-pointer ${
                    active === "home"
                      ? "text-cyan-600 dark:text-cyan-400"
                      : "text-foreground hover:text-cyan-600 dark:hover:text-cyan-400"
                  }`}
                >
                  <span>Home</span>
                </button>
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className={`text-left min-h-[52px] px-1 rounded-lg flex items-center justify-between text-lg font-medium tracking-tight transition-colors cursor-pointer ${
                      active === link.id
                        ? "text-cyan-600 dark:text-cyan-400"
                        : "text-foreground hover:text-cyan-600 dark:hover:text-cyan-400"
                    }`}
                  >
                    <span>{link.label}</span>
                  </button>
                ))}
              </div>

              <div className="pt-6 border-t border-border-subtle flex flex-col gap-4">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full min-h-[48px] rounded-lg bg-cyan-500 text-[#06070B] font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] transition-colors"
                >
                  <FileText size={15} />
                  <span>View CV</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-[11px] font-mono text-muted-foreground">
                  <span>Addis Ababa, Ethiopia</span>
                  <span className="w-1 h-1 rounded-full bg-emerald-500 inline-block" />
                  <span>Open to work</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 bg-black/50 md:hidden z-[45] cursor-default"
            aria-label="Close menu"
          />
        )}
      </AnimatePresence>
    </>
  );
}
