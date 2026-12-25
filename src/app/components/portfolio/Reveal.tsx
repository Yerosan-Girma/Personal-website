import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ElementType,
  type ReactNode,
} from "react";
import { m, type TargetAndTransition } from "motion/react";

export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

export const ANIMATION_SETTINGS = {
  mobile: {
    yOffset: 12,
    duration: 0.36,
    staggerDelay: 0.05,
  },
  tablet: {
    yOffset: 18,
    duration: 0.42,
    staggerDelay: 0.055,
  },
  desktop: {
    yOffset: 24,
    duration: 0.48,
    staggerDelay: 0.06,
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

interface MediaSnapshot {
  reducedMotion: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isTouch: boolean;
  isShortViewport: boolean;
}

const DEFAULT_SNAPSHOT: MediaSnapshot = {
  reducedMotion: false,
  isMobile: false,
  isTablet: false,
  isTouch: false,
  isShortViewport: false,
};

function readMediaSnapshot(): MediaSnapshot {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return DEFAULT_SNAPSHOT;
  }
  return {
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    isMobile: window.matchMedia("(max-width: 639px)").matches,
    isTablet: window.matchMedia("(min-width: 640px) and (max-width: 1023px)").matches,
    isTouch: window.matchMedia("(hover: none), (pointer: coarse)").matches,
    isShortViewport: window.matchMedia("(max-height: 520px)").matches,
  };
}

let cachedMediaSnapshot: MediaSnapshot | null = null;
const mediaSubscribers = new Set<() => void>();
let mediaCleanup: (() => void) | null = null;

function getMediaSnapshot(): MediaSnapshot {
  if (!cachedMediaSnapshot) {
    cachedMediaSnapshot = readMediaSnapshot();
  }
  return cachedMediaSnapshot;
}

function getServerMediaSnapshot(): MediaSnapshot {
  return DEFAULT_SNAPSHOT;
}

function bindMediaListeners() {
  if (mediaCleanup || typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return;
  }
  const queries = [
    window.matchMedia("(prefers-reduced-motion: reduce)"),
    window.matchMedia("(max-width: 639px)"),
    window.matchMedia("(min-width: 640px) and (max-width: 1023px)"),
    window.matchMedia("(hover: none), (pointer: coarse)"),
    window.matchMedia("(max-height: 520px)"),
  ];

  const onChange = () => {
    const next = readMediaSnapshot();
    const prev = cachedMediaSnapshot;
    if (
      prev &&
      prev.reducedMotion === next.reducedMotion &&
      prev.isMobile === next.isMobile &&
      prev.isTablet === next.isTablet &&
      prev.isTouch === next.isTouch &&
      prev.isShortViewport === next.isShortViewport
    ) {
      return;
    }
    cachedMediaSnapshot = next;
    mediaSubscribers.forEach((cb) => cb());
  };

  queries.forEach((mq) => mq.addEventListener("change", onChange));
  mediaCleanup = () => {
    queries.forEach((mq) => mq.removeEventListener("change", onChange));
    mediaCleanup = null;
  };
}

function subscribeMediaStore(listener: () => void) {
  mediaSubscribers.add(listener);
  bindMediaListeners();
  return () => {
    mediaSubscribers.delete(listener);
    if (mediaSubscribers.size === 0) {
      mediaCleanup?.();
    }
  };
}

/** Shared viewport & reduced-motion profile calibrated for mobile and desktop without per-node re-renders. */
export function useAnimationProfile(): AnimationProfile {
  const vp = useSyncExternalStore(subscribeMediaStore, getMediaSnapshot, getServerMediaSnapshot);

  const tier =
    vp.isMobile
      ? ANIMATION_SETTINGS.mobile
      : vp.isTablet || vp.isTouch
        ? ANIMATION_SETTINGS.tablet
        : ANIMATION_SETTINGS.desktop;

  const yOffset = vp.reducedMotion ? 0 : tier.yOffset;
  const xOffset = 0;
  const duration = vp.reducedMotion ? 0 : tier.duration;
  const staggerDelay = vp.reducedMotion ? 0 : tier.staggerDelay;
  const allowBlur = false;
  const allowParallax =
    !vp.reducedMotion && !vp.isMobile && !vp.isTablet && !vp.isTouch && !vp.isShortViewport;

  return {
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
const observerCallbacks = new WeakMap<Element, () => void>();
let defaultObserver: IntersectionObserver | null = null;
let sharedResizeObserver: ResizeObserver | null = null;
let scrollCheckFrame = 0;
let safetySweepTimer = 0;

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
  window.removeEventListener("scrollend", scheduleTargetCheck);
  window.removeEventListener("hashchange", scheduleTargetCheck);
  window.removeEventListener("resize", scheduleTargetCheck);
  window.removeEventListener("orientationchange", scheduleTargetCheck);
  window.removeEventListener("pageshow", scheduleTargetCheck);
  sharedResizeObserver?.disconnect();
  sharedResizeObserver = null;
  if (scrollCheckFrame) {
    window.cancelAnimationFrame(scrollCheckFrame);
    scrollCheckFrame = 0;
  }
  if (safetySweepTimer) {
    window.clearTimeout(safetySweepTimer);
    safetySweepTimer = 0;
  }
}

function ensureDefaultObserver() {
  if (!defaultObserver && typeof window !== "undefined" && "IntersectionObserver" in window) {
    defaultObserver = new IntersectionObserver(
      (entries) => {
        const vh = window.innerHeight || document.documentElement.clientHeight || 0;
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= vh * 1.08) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) cb();
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: "80px 0px 80px 0px",
      }
    );
  }
  return defaultObserver;
}

function registerScrollCheck(check: () => boolean) {
  pendingScrollChecks.add(check);
  if (pendingScrollChecks.size === 1 && typeof window !== "undefined") {
    window.addEventListener("scroll", scheduleTargetCheck, { passive: true });
    window.addEventListener("scrollend", scheduleTargetCheck, { passive: true });
    window.addEventListener("hashchange", scheduleTargetCheck, { passive: true });
    window.addEventListener("resize", scheduleTargetCheck, { passive: true });
    window.addEventListener("orientationchange", scheduleTargetCheck, { passive: true });
    window.addEventListener("pageshow", scheduleTargetCheck, { passive: true });
    if (typeof ResizeObserver !== "undefined" && document.body) {
      sharedResizeObserver = new ResizeObserver(scheduleTargetCheck);
      sharedResizeObserver.observe(document.body);
    }
  }
  if (!safetySweepTimer && typeof window !== "undefined") {
    safetySweepTimer = window.setTimeout(() => {
      safetySweepTimer = 0;
      scheduleTargetCheck();
    }, 260);
  }
  scheduleTargetCheck();

  return () => {
    pendingScrollChecks.delete(check);
    if (pendingScrollChecks.size === 0) {
      detachGlobalListeners();
    }
  };
}

function isElementVisibleOrAbove(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return false;
  const vh = window.innerHeight || document.documentElement.clientHeight;
  const atBottom = window.scrollY + vh >= (document.documentElement.scrollHeight || 0) - 64;
  if (atBottom && rect.top <= vh + 320) return true;
  return rect.top <= vh * 1.15 || rect.bottom < 0;
}

export interface UseOnceVisibleOptions {
  reducedMotion?: boolean;
  immediate?: boolean;
  threshold?: number;
  rootMargin?: string;
}

/**
 * Viewport detection hook using shared IntersectionObserver + batched rAF fallback
 * so scroll-triggered elements animate once cleanly without forced mount reflows.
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
    if (visible) return;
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

    let revealed = false;
    let customObserver: IntersectionObserver | null = null;
    let unregisterScrollCheck = () => {};
    const usingDefault = threshold == null && rootMargin == null;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      setVisible(true);
      observerCallbacks.delete(element);
      if (usingDefault) {
        defaultObserver?.unobserve(element);
      } else {
        customObserver?.disconnect();
      }
      unregisterScrollCheck();
    };

    if (usingDefault) {
      const obs = ensureDefaultObserver();
      if (obs) {
        observerCallbacks.set(element, reveal);
        obs.observe(element);
      }
    } else {
      customObserver = new IntersectionObserver(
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
      customObserver.observe(element);
    }

    unregisterScrollCheck = registerScrollCheck(() => {
      if (!isElementVisibleOrAbove(element)) return false;
      reveal();
      return true;
    });

    return () => {
      observerCallbacks.delete(element);
      if (usingDefault) {
        defaultObserver?.unobserve(element);
      } else {
        customObserver?.disconnect();
      }
      unregisterScrollCheck();
    };
  }, [visible, reducedMotion, immediate, threshold, rootMargin]);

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
  aboveFold?: boolean;
}

export function StaggerItem({
  children,
  className = "",
  variant = "slideInUp",
  as = "div",
  aboveFold = false,
}: StaggerItemProps) {
  const profile = useAnimationProfile();

  const hiddenState: TargetAndTransition =
    profile.reducedMotion
      ? { opacity: 1, y: 0 }
      : variant === "fade"
        ? { opacity: aboveFold ? 0.88 : 0 }
        : {
            opacity: aboveFold ? 0.88 : 0,
            y: aboveFold ? Math.min(profile.yOffset, 10) : profile.yOffset,
          };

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
