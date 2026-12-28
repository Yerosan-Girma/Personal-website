import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

const media = typeof window !== "undefined" && window.matchMedia?.bind(window);
const reduce = media && media("(prefers-reduced-motion: reduce)");
const desktop = media && media("(min-width: 1024px) and (min-height: 521px) and (hover: hover) and (pointer: fine)");

function subscribe(listener: () => void) {
  if (!reduce || !desktop) return () => {};
  reduce.addEventListener("change", listener);
  desktop.addEventListener("change", listener);
  return () => {
    reduce.removeEventListener("change", listener);
    desktop.removeEventListener("change", listener);
  };
}

function motionMode() {
  if (!reduce || !desktop) return "reduced";
  return reduce.matches ? "reduced" : desktop.matches ? "desktop" : "standard";
}

export function useAnimationProfile() {
  const mode = useSyncExternalStore(subscribe, motionMode, () => "reduced");
  return { reducedMotion: mode === "reduced", allowParallax: mode === "desktop" };
}

// Content is visible by default. Intersection only starts a short enhancement,
// so a missed observation, a deep link or a failed animation can't hide a card.
const pending = new WeakMap<Element, () => void>();
let observer: IntersectionObserver | undefined;

export function useOnceVisible<T extends HTMLElement = HTMLDivElement>({
  immediate = false,
  reducedMotion = false,
} = {}) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(immediate || reducedMotion || Boolean(reduce && reduce.matches));

  useEffect(() => {
    const node = ref.current;
    if (!node || seen) return;
    if (immediate || reducedMotion || (reduce && reduce.matches) || typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }

    observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        pending.get(entry.target)?.();
        pending.delete(entry.target);
        observer?.unobserve(entry.target);
      }
    }, { rootMargin: "0px 0px -6% 0px" });

    pending.set(node, () => setSeen(true));
    observer.observe(node);
    return () => {
      pending.delete(node);
      observer?.unobserve(node);
    };
  }, [seen, immediate, reducedMotion]);

  return [ref, seen] as const;
}

// Section headings can replay when revisited without reanimating every card.
export function useSectionMotion(immediate = false) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(immediate);
  useEffect(() => {
    const node = ref.current;
    if (!node || immediate || (reduce && reduce.matches)) return;
    if (typeof IntersectionObserver === "undefined") return;
    const sectionObserver = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting && entry.intersectionRatio >= 0.1);
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.1 });
    sectionObserver.observe(node);
    return () => sectionObserver.disconnect();
  }, [immediate]);
  return [ref, inView] as const;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
  as?: "div" | "li";
}

export function SlideUp({ children, className = "", as: Tag = "div", immediate, delay }: RevealProps) {
  const [ref, seen] = useOnceVisible<HTMLDivElement & HTMLLIElement>({ immediate });
  return (
    <Tag
      ref={ref}
      className={`reveal-item ${seen && !immediate ? "reveal-in" : ""} ${className}`}
      style={delay ? { animationDelay: `${Math.min(delay, 200)}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

export function FadeIn({ className = "", ...props }: RevealProps) {
  return <SlideUp {...props} className={`reveal-fade ${className}`} />;
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
  staggerChildren?: number;
  delayChildren?: number;
}

// Each card observes its own position, including those far below the grid's first row.
export function StaggerContainer({
  children, className = "", as: Tag = "div", staggerChildren = 0.05, delayChildren = 0,
}: StaggerProps) {
  const timing = {
    "--stagger": `${staggerChildren}s`,
    "--lead": `${delayChildren}s`,
  } as CSSProperties;
  return <Tag className={`reveal-group ${className}`} style={timing}>{children}</Tag>;
}

export const StaggerItem = SlideUp;
