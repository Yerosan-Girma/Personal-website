import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { m, useReducedMotion, type TargetAndTransition } from "motion/react";

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export const ANIMATION_SETTINGS = {
  mobile: {
    yOffset: 12,
    duration: 0.34,
    staggerDelay: 0.06,
  },
  tablet: {
    yOffset: 18,
    duration: 0.4,
    staggerDelay: 0.08,
  },
  desktop: {
    yOffset: 24,
    duration: 0.5,
    staggerDelay: 0.1,
  },
} as const;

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

/** Reactive viewport & motion profile calibrated for mobile (12px/350ms/60ms) and desktop (24px/500ms/100ms). */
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

  const tier =
    vp.isMobile
      ? ANIMATION_SETTINGS.mobile
      : vp.isTablet || vp.isTouch
        ? ANIMATION_SETTINGS.tablet
        : ANIMATION_SETTINGS.desktop;

  const yOffset = reducedMotion ? 0 : tier.yOffset;
  const xOffset = 0;
  const duration = reducedMotion ? 0 : tier.duration;
  const staggerDelay = reducedMotion ? 0 : tier.staggerDelay;
  const allowBlur = false;
  const allowParallax =
    !reducedMotion && !vp.isMobile && !vp.isTablet && !vp.isTouch && !vp.isShortViewport;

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
 * Viewport detection hook using IntersectionObserver + rAF scroll fallback + safety timeout
 * so scroll-triggered elements animate once and never remain stuck invisible.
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

    if (
      reducedMotion ||
      immediate ||
      typeof window === "undefined" ||
      !("IntersectionObserver" in window)
    ) {
      setVisible(true);
      return;
    }

    const isWithinOrAboveViewport = () => {
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const atBottom =
        window.scrollY + vh >= (document.documentElement.scrollHeight || 0) - 40;
      if (atBottom && rect.top <= vh + 240) return true;
      return rect.top <= vh * 1.08;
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
        if (
          entry.isIntersecting ||
          entry.boundingClientRect.top <= (window.innerHeight || 0) * 1.08
        ) {
          reveal();
        }
      },
      {
        threshold: threshold ?? 0.01,
        rootMargin: rootMargin ?? "80px 0px 80px 0px",
      }
    );

    observer.observe(element);
    unregisterScrollCheck = registerScrollCheck(() => {
      if (!isWithinOrAboveViewport()) return false;
      reveal();
      return true;
    });

    const safetyTimer = window.setTimeout(() => {
      if (!revealed && isWithinOrAboveViewport()) {
        reveal();
      }
    }, 650);

    return () => {
      window.clearTimeout(safetyTimer);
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
  if (profile.reducedMotion) {
    return {
      hidden: { opacity: 1, y: 0 },
      shown: { opacity: 1, y: 0 },
    };
  }

  const yDist =
    customDistance != null
      ? Math.min(customDistance, profile.yOffset)
      : profile.yOffset;

  if (variant === "fade") {
    return {
      hidden: { opacity: 0 },
      shown: { opacity: 1 },
    };
  }

  if (variant === "slideInDown") {
    return {
      hidden: { opacity: 0, y: -Math.min(yDist, 12) },
      shown: { opacity: 1, y: 0 },
    };
  }

  return {
    hidden: { opacity: 0, y: yDist },
    shown: { opacity: 1, y: 0 },
  };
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

/** GPU-composited Fade-In & Slide-Up reveal calibrated per device tier and executed once. */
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
    : (profile.isMobile || profile.isTouch
        ? Math.min(delay * 0.6, 220)
        : Math.min(delay, 360)) / 1000;

  const MotionTag = motionElements[as];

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
        ease: EASE_SMOOTH,
      }}
      onAnimationComplete={() => {
        if (visible && !settled) setSettled(true);
      }}
      className={`reveal-item ${className}`.trim()}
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

/** Subtle upward translation and fade reveal (12px mobile / 24px desktop). */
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
  span: m.span,
};

/** Shares one viewport trigger across related items and staggers them (60ms mobile / 100ms desktop). */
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
        ? Math.min(staggerChildren, ANIMATION_SETTINGS.mobile.staggerDelay)
        : profile.isTablet || profile.isTouch
          ? Math.min(staggerChildren, ANIMATION_SETTINGS.tablet.staggerDelay)
          : Math.min(staggerChildren, ANIMATION_SETTINGS.desktop.staggerDelay)
      : profile.staggerDelay;

  const initialDelay = profile.reducedMotion
    ? 0
    : profile.isMobile
      ? Math.min(delayChildren * 0.65, 0.18)
      : profile.isTablet || profile.isTouch
        ? Math.min(delayChildren * 0.8, 0.24)
        : Math.min(delayChildren, 0.35);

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
            delayChildren: initialDelay,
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
  as?: "div" | "li" | "span";
}

export function StaggerItem({
  children,
  className = "",
  variant = "slideInUp",
  as = "div",
}: StaggerItemProps) {
  const profile = useAnimationProfile();

  const hiddenState: TargetAndTransition =
    profile.reducedMotion
      ? { opacity: 1, y: 0 }
      : variant === "fade"
        ? { opacity: 0 }
        : { opacity: 0, y: profile.yOffset };

  const visibleState: TargetAndTransition = {
    opacity: 1,
    y: 0,
  };

  const MotionTag = staggerItemMotionElements[as];

  return (
    <MotionTag
      variants={{
        hidden: hiddenState,
        visible: visibleState,
      }}
      transition={{ duration: profile.duration, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
