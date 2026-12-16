import { useEffect, useRef, useState, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "slideInUp" | "slideInLeft" | "slideInRight" | "fade";
}

/**
 * Reveal — Reference-inspired smooth scroll reveal (blur + translate + opacity)
 * with guaranteed visibility fallback if jumped past via nav links or fast scrolling.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "slideInUp",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const revealIfScrolledPastOrVisible = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 1.05) {
        setShown(true);
        return true;
      }
      return false;
    };

    if (revealIfScrolledPastOrVisible()) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          setShown(true);
          obs.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: "80px 0px" }
    );
    obs.observe(el);

    const onScrollCheck = () => {
      if (revealIfScrolledPastOrVisible()) {
        obs.disconnect();
        window.removeEventListener("scroll", onScrollCheck);
      }
    };
    window.addEventListener("scroll", onScrollCheck, { passive: true });

    // Safety fallback matching reference site fallback timer so no element ever stays invisible
    const fallback = window.setTimeout(() => {
      setShown(true);
    }, 1200);

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScrollCheck);
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={variant}
      data-shown={shown ? "true" : "false"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal-item ${className}`}
    >
      {children}
    </div>
  );
}
