import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { m, useReducedMotion, type TargetAndTransition } from "motion/react";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export type RevealVariant =
  | "slideInUp"
  | "slideInDown"
  | "slideInLeft"
  | "slideInRight"
  | "fade"
  | "scale"
  | "blurScaleIn"
  | "widthExpand";

export interface AnimationProfile {
  reducedMotion: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isTouch: boolean;
  isShortViewport: boolean;
  yOffset: number;
  xOffset: number;
  duration: number;
  staggerDelay: number;
  allowBlur: boolean;
  allowParallax: boolean;
}

function readViewportMatches() {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return {
      isMobile: false,
      isTablet: false,
      isTouch: false,
      isShortViewport: false,
    };
  }
  return {
    isMobile: window.matchMedia("(max-width: 639px)").matches,
    isTablet: window.matchMedia("(min-width: 640px) and (max-width: 1023px)").matches,
    isTouch: window.matchMedia("(hover: none), (pointer: coarse)").matches,
    isShortViewport: window.matchMedia("(max-height: 520px)").matches,
  };
}

/** Reactive viewport & motion profile so animations adapt cleanly across desktop, tablet, and mobile. */
export function useAnimationProfile(): AnimationProfile {
  const reducedMotion = useReducedMotion() ?? false;
  const [vp, setVp] = useState(readViewportMatches);

  useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return;
    const queries = [
      window.matchMedia("(max-width: 639px)"),
      window.matchMedia("(min-width: 640px) and (max-width: 1023px)"),
      window.matchMedia("(hover: none), (pointer: coarse)"),
      window.matchMedia("(max-height: 520px)"),
    ];

    const sync = () => setVp(readViewportMatches());
    sync();

    queries.forEach((mq) => mq.addEventListener("change", sync));
    return () => queries.forEach((mq) => mq.removeEventListener("change", sync));
  }, []);

  const yOffset = reducedMotion ? 0 : vp.isMobile ? 14 : vp.isTablet ? 18 : 24;
  const xOffset = reducedMotion ? 0 : vp.isMobile ? 12 : vp.isTablet ? 20 : 28;
  const duration = reducedMotion ? 0 : vp.isMobile ? 0.46 : vp.isTablet ? 0.56 : 0.66;
  const staggerDelay = reducedMotion ? 0 : vp.isMobile ? 0.045 : vp.isTablet ? 0.06 : 0.08;
  const allowBlur = !reducedMotion && !vp.isMobile && !vp.isTouch;
  const allowParallax = !reducedMotion && !vp.isMobile && !vp.isTouch && !vp.isShortViewport;

  return {
    reducedMotion,
    ...vp,
    yOffset,
    xOffset,
    duration,
    staggerDelay,
    allowBlur,
    allowParallax,
  };
}

const pendingScrollChecks = new Set<() => boolean>();
let scrollCheckFrame = 0;

function checkPendingTargets() {
  scrollCheckFrame = 0;
  for (const check of Array.from(pendingScrollChecks)) {
    if (check()) pendingScrollChecks.delete(check);
  }
  if (pendingScrollChecks.size === 0) {
    detachGlobalListeners();
  }
}

function scheduleTargetCheck() {
  if (!scrollCheckFrame && typeof window !== "undefined") {
    scrollCheckFrame = window.requestAnimationFrame(checkPendingTargets);
  }
}

function detachGlobalListeners() {
  if (typeof window === "undefined") return;
  window.removeEventListener("scroll", scheduleTargetCheck);
  window.removeEventListener("resize", scheduleTargetCheck);
  window.removeEventListener("orientationchange", scheduleTargetCheck);
  if (scrollCheckFrame) {
    window.cancelAnimationFrame(scrollCheckFrame);
    scrollCheckFrame = 0;
  }
}

function registerScrollCheck(check: () => boolean) {
  pendingScrollChecks.add(check);
  if (pendingScrollChecks.size === 1 && typeof window !== "undefined") {
    window.addEventListener("scroll", scheduleTargetCheck, { passive: true });
    window.addEventListener("resize", scheduleTargetCheck, { passive: true });
    window.addEventListener("orientationchange", scheduleTargetCheck, { passive: true });
  }

  return () => {
    pendingScrollChecks.delete(check);
    if (pendingScrollChecks.size === 0) {
      detachGlobalListeners();
    }
  };
}

export interface UseOnceVisibleOptions {
  reducedMotion?: boolean;
  immediate?: boolean;
  threshold?: number;
  rootMargin?: string;
}

/**
 * Reusable viewport detection hook built on IntersectionObserver with a shared
 * rAF scroll/resize/orientationchange fallback so elements never remain hidden.
 */
export function useOnceVisible<T extends HTMLElement = HTMLDivElement>({
  reducedMotion = false,
  immediate = false,
  threshold,
  rootMargin,
}: UseOnceVisibleOptions = {}) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(Boolean(reducedMotion || immediate));

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (reducedMotion || immediate || typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const isShort = window.innerHeight <= 520 || window.innerWidth < 640;

    const isWithinOrAboveViewport = () => {
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return rect.top <= vh * 0.96;
    };

    if (isWithinOrAboveViewport()) {
      setVisible(true);
      return;
    }

    let unregisterScrollCheck = () => {};
    let observer: IntersectionObserver | null = null;
    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setVisible(true);
      observer?.disconnect();
      unregisterScrollCheck();
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 0) * 0.96) {
          reveal();
        }
      },
      {
        threshold: threshold ?? (isShort ? 0.01 : 0.05),
        rootMargin: rootMargin ?? (isShort ? "0px 0px -1% 0px" : "0px 0px -5% 0px"),
      }
    );

    observer.observe(element);
    unregisterScrollCheck = registerScrollCheck(() => {
      if (!isWithinOrAboveViewport()) return false;
      reveal();
      return true;
    });

    return () => {
      observer?.disconnect();
      unregisterScrollCheck();
    };
  }, [reducedMotion, immediate, threshold, rootMargin]);

  return [ref, visible] as const;
}

function getVariantStates(
  variant: RevealVariant,
  profile: AnimationProfile,
  customDistance?: number
): { hidden: TargetAndTransition; shown: TargetAndTransition } {
  const yDist = customDistance ?? profile.yOffset;
  const xDist = customDistance ?? profile.xOffset;

  switch (variant) {
    case "slideInUp":
      return {
        hidden: { opacity: 0, y: yDist },
        shown: { opacity: 1, y: 0 },
      };
    case "slideInDown":
      return {
        hidden: { opacity: 0, y: -yDist },
        shown: { opacity: 1, y: 0 },
      };
    case "slideInLeft":
      return {
        hidden: { opacity: 0, x: -xDist },
        shown: { opacity: 1, x: 0 },
      };
    case "slideInRight":
      return {
        hidden: { opacity: 0, x: xDist },
        shown: { opacity: 1, x: 0 },
      };
    case "fade":
      return {
        hidden: { opacity: 0 },
        shown: { opacity: 1 },
      };
    case "scale":
      return {
        hidden: { opacity: 0, scale: profile.isMobile ? 0.98 : 0.96, y: profile.isMobile ? 10 : 12 },
        shown: { opacity: 1, scale: 1, y: 0 },
      };
    case "blurScaleIn":
      if (profile.allowBlur) {
        return {
          hidden: { opacity: 0, scale: 0.96, y: 14, filter: "blur(8px)" },
          shown: { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" },
        };
      }
      return {
        hidden: { opacity: 0, scale: 0.98, y: 12 },
        shown: { opacity: 1, scale: 1, y: 0 },
      };
    case "widthExpand":
      return {
        hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
        shown: { opacity: 1, clipPath: "inset(0 0% 0 0)" },
      };
  }
}

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  mobileVariant?: RevealVariant;
  distance?: number;
  immediate?: boolean;
  as?: "div" | "section" | "article" | "li" | "span" | "footer" | "aside";
}

const motionElements: Record<NonNullable<RevealProps["as"]>, ElementType> = {
  div: m.div,
  section: m.section,
  article: m.article,
  li: m.li,
  span: m.span,
  footer: m.footer,
  aside: m.aside,
};

/** Reveals an element once as it enters the viewport, adapting distance and timing by device. */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration,
  variant = "slideInUp",
  mobileVariant,
  distance,
  immediate = false,
  as = "div",
}: RevealProps) {
  const profile = useAnimationProfile();
  const [ref, visible] = useOnceVisible<HTMLDivElement>({
    reducedMotion: profile.reducedMotion,
    immediate,
  });
  const [settled, setSettled] = useState(profile.reducedMotion);

  const activeVariant =
    (profile.isMobile || profile.isTablet) && mobileVariant ? mobileVariant : variant;

  const { hidden, shown } = getVariantStates(activeVariant, profile, distance);
  const effectiveDuration = profile.reducedMotion ? 0 : (duration ?? profile.duration);
  const effectiveDelay = profile.reducedMotion
    ? 0
    : (profile.isMobile ? Math.min(delay, 180) * 0.75 : delay) / 1000;

  const MotionTag = motionElements[as];
  const originClass = activeVariant === "widthExpand" ? "origin-left" : "";

  return (
    <MotionTag
      ref={ref}
      data-reveal={activeVariant}
      data-shown={visible ? "true" : "false"}
      initial={profile.reducedMotion ? false : hidden}
      animate={visible ? shown : hidden}
      transition={{
        duration: effectiveDuration,
        delay: effectiveDelay,
        ease: activeVariant === "blurScaleIn" || activeVariant === "widthExpand" ? EASE_OUT_EXPO : EASE_SMOOTH,
      }}
      onAnimationComplete={() => {
        if (visible && !settled) setSettled(true);
      }}
      className={`reveal-item ${originClass} ${className}`.trim()}
      style={!settled && !profile.reducedMotion ? { willChange: "transform, opacity" } : undefined}
    >
      {children}
    </MotionTag>
  );
}

export const Reveal = ScrollReveal;

/** Smooth opacity transition reveal. */
export function FadeIn({
  children,
  className = "",
  delay = 0,
  duration,
  immediate = false,
  as = "div",
}: Omit<RevealProps, "variant" | "mobileVariant" | "distance">) {
  return (
    <ScrollReveal
      variant="fade"
      className={className}
      delay={delay}
      duration={duration}
      immediate={immediate}
      as={as}
    >
      {children}
    </ScrollReveal>
  );
}

/** Subtle upward translation and fade reveal. */
export function SlideUp({
  children,
  className = "",
  delay = 0,
  duration,
  distance,
  immediate = false,
  as = "div",
}: Omit<RevealProps, "variant" | "mobileVariant">) {
  return (
    <ScrollReveal
      variant="slideInUp"
      className={className}
      delay={delay}
      duration={duration}
      distance={distance}
      immediate={immediate}
      as={as}
    >
      {children}
    </ScrollReveal>
  );
}

export interface StaggerProps {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
  staggerChildren?: number;
  immediate?: boolean;
  as?: "div" | "ul" | "ol" | "dl";
}

const staggerMotionElements: Record<NonNullable<StaggerProps["as"]>, ElementType> = {
  div: m.div,
  ul: m.ul,
  ol: m.ol,
  dl: m.dl,
};

const staggerItemMotionElements: Record<NonNullable<StaggerItemProps["as"]>, ElementType> = {
  div: m.div,
  li: m.li,
};

/** Shares one viewport trigger across a list and reveals its items sequentially. */
export function StaggerContainer({
  children,
  className = "",
  delayChildren = 0.02,
  staggerChildren,
  immediate = false,
  as = "div",
}: StaggerProps) {
  const profile = useAnimationProfile();
  const [ref, visible] = useOnceVisible<HTMLElement>({
    reducedMotion: profile.reducedMotion,
    immediate,
  });

  const step = profile.reducedMotion
    ? 0
    : staggerChildren != null
      ? profile.isMobile
        ? Math.min(staggerChildren, 0.055)
        : staggerChildren
      : profile.staggerDelay;

  const MotionTag = staggerMotionElements[as];

  return (
    <MotionTag
      ref={ref}
      initial={profile.reducedMotion ? false : "hidden"}
      animate={visible ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: {
            delayChildren: profile.reducedMotion ? 0 : delayChildren,
            staggerChildren: step,
          },
        },
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  variant?: "slideInUp" | "fade" | "scale" | "slideInLeft" | "slideInRight";
  as?: "div" | "li";
}

export function StaggerItem({
  children,
  className = "",
  variant = "slideInUp",
  as = "div",
}: StaggerItemProps) {
  const profile = useAnimationProfile();
  const y = profile.reducedMotion ? 0 : profile.isMobile ? 12 : 18;
  const x = profile.reducedMotion ? 0 : profile.isMobile ? 10 : 18;

  const hiddenState: TargetAndTransition =
    profile.reducedMotion
      ? { opacity: 1, x: 0, y: 0, scale: 1 }
      : variant === "fade"
        ? { opacity: 0 }
        : variant === "scale"
          ? { opacity: 0, y: y * 0.6, scale: 0.96 }
          : variant === "slideInLeft"
            ? { opacity: 0, x: -x }
            : variant === "slideInRight"
              ? { opacity: 0, x }
              : { opacity: 0, y };

  const visibleState: TargetAndTransition = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
  };

  const MotionTag = staggerItemMotionElements[as];

  return (
    <MotionTag
      variants={{
        hidden: hiddenState,
        visible: visibleState,
      }}
      transition={{ duration: profile.reducedMotion ? 0 : profile.duration * 0.85, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
