import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Command } from "cmdk";
import { useNavigate, useLocation } from "react-router";
import {
  ArrowUpRight,
  Copy,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Moon,
  Search,
  Sun,
  User,
  Wrench,
  Briefcase,
} from "lucide-react";
import { toast } from "./Toast";
import { projects, type Project } from "../../data/projects";
import { useTheme } from "../../context/ThemeContext";
import { scrollToSection } from "../../utils/springPhysics";
import { acquireModalLock } from "../../utils/modalLock";
import { openExternalWebsite } from "../../utils/externalLinks";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSelectProject?: (project: Project) => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  onSelectProject,
}: CommandPaletteProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    return acquireModalLock();
  }, [open]);

  if (!open) return null;

  const isHome =
    location.pathname === "/" ||
    location.pathname === "/portfolio" ||
    location.pathname === "/home";

  const goSection = (id: string) => {
    onOpenChange(false);
    if (!isHome) {
      navigate(id === "home" ? "/" : `/#${id}`);
      return;
    }
    scrollToSection(id);
  };

  const handleCopyEmail = async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText("yerosang463@gmail.com");
      toast.success("Email copied to clipboard", {
        description: "yerosang463@gmail.com",
      });
    } catch {
      toast.error("Copy unavailable — use yerosang463@gmail.com");
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[8dvh] sm:pt-[12dvh] px-3 sm:px-4"
      onClick={() => onOpenChange(false)}
    >
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" aria-hidden="true" />
      <div
        className="relative z-10 w-full max-w-xl rounded-2xl border border-border-strong bg-surface shadow-2xl overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation command palette"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Portfolio command palette" className="w-full">
          <div className="flex items-center gap-2 px-2 sm:px-4 border-b border-border focus-within:border-primary">
            <Search size={16} className="text-ink-muted shrink-0" aria-hidden="true" />
            <Command.Input
              autoFocus
              placeholder="Jump to section, project, or action…"
              className="min-w-0 flex-1 h-12 bg-transparent text-base sm:text-sm text-foreground placeholder:text-ink-muted outline-none"
            />
            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-ink-muted border border-border rounded">
              ESC
            </kbd>
          </div>

          <Command.List className="max-h-[min(360px,calc(78dvh-3rem))] overflow-y-auto overscroll-contain p-2 space-y-2">
            <Command.Empty className="py-8 text-center text-xs font-mono text-ink-muted">
              No matching section or project.
            </Command.Empty>

            <Command.Group
              heading="Sections"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs lg:[&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-ink-muted"
            >
              {[
                { label: "Home", id: "home", icon: Home },
                { label: "About Me", id: "about", icon: User },
                { label: "Technical Skills", id: "skills", icon: Wrench },
                { label: "Selected Projects", id: "projects", icon: FolderGit2 },
                { label: "Experience & Certificates", id: "experience", icon: Briefcase },
                { label: "Contact", id: "contact", icon: Mail },
              ].map((s) => (
                <Command.Item
                  key={s.id}
                  value={s.label}
                  onSelect={() => goSection(s.id)}
                  className="flex items-center gap-3 min-h-[44px] px-3 py-2.5 rounded-xl text-sm text-foreground aria-selected:bg-surface-raised aria-selected:text-primary cursor-pointer"
                >
                  <s.icon size={15} className="text-ink-muted" aria-hidden="true" />
                  <span>{s.label}</span>
                </Command.Item>
              ))}
              <Command.Item
                value="More Projects (/projects)"
                onSelect={() => {
                  onOpenChange(false);
                  navigate("/projects");
                }}
                className="flex items-center justify-between min-h-[44px] px-3 py-2.5 rounded-xl text-sm text-foreground aria-selected:bg-surface-raised aria-selected:text-primary cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <FolderGit2 size={15} className="text-ink-muted" aria-hidden="true" />
                  <span>All More Projects (/projects)</span>
                </span>
                <ArrowUpRight size={14} className="text-ink-muted" aria-hidden="true" />
              </Command.Item>
            </Command.Group>

            <Command.Group
              heading="Projects"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs lg:[&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-ink-muted"
            >
              {projects.map((p, idx) => (
                <Command.Item
                  key={p.id}
                  value={`${p.title} ${p.subtitle} ${p.tech.join(" ")}`}
                  onSelect={() => {
                    onOpenChange(false);
                    if (onSelectProject) {
                      onSelectProject(p);
                    } else if (p.demo) {
                      openExternalWebsite(p.demo);
                    }
                  }}
                  className="flex items-center justify-between min-h-[44px] px-3 py-2.5 rounded-xl text-sm text-foreground aria-selected:bg-surface-raised aria-selected:text-primary cursor-pointer"
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-sm lg:text-[11px] text-accent-warm tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="wrap-anywhere font-medium">{p.title}</span>
                  </span>
                  <span className="font-mono text-sm lg:text-[11px] text-ink-muted shrink-0 ml-2">
                    {p.year}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Actions"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-xs lg:[&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-ink-muted"
            >
              <Command.Item
                value="View Curriculum Vitae CV Resume"
                onSelect={() => {
                  onOpenChange(false);
                  navigate("/resume");
                }}
                className="flex items-center gap-3 min-h-[44px] px-3 py-2.5 rounded-xl text-sm text-foreground aria-selected:bg-surface-raised aria-selected:text-primary cursor-pointer"
              >
                <FileText size={15} className="text-ink-muted" aria-hidden="true" />
                <span>View CV / Printable Resume</span>
              </Command.Item>
              <Command.Item
                value="Copy Email Address yerosang463@gmail.com"
                onSelect={handleCopyEmail}
                className="flex items-center gap-3 min-h-[44px] px-3 py-2.5 rounded-xl text-sm text-foreground aria-selected:bg-surface-raised aria-selected:text-primary cursor-pointer"
              >
                <Copy size={15} className="text-ink-muted" aria-hidden="true" />
                <span>Copy Email (yerosang463@gmail.com)</span>
              </Command.Item>
              <Command.Item
                value="Toggle Dark Light Theme"
                onSelect={() => {
                  onOpenChange(false);
                  toggleTheme();
                }}
                className="flex items-center gap-3 min-h-[44px] px-3 py-2.5 rounded-xl text-sm text-foreground aria-selected:bg-surface-raised aria-selected:text-primary cursor-pointer"
              >
                {isDark ? (
                  <Sun size={15} className="text-ink-muted" aria-hidden="true" />
                ) : (
                  <Moon size={15} className="text-ink-muted" aria-hidden="true" />
                )}
                <span>Switch to {isDark ? "Light" : "Dark"} Theme</span>
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>,
    document.body
  );
}
