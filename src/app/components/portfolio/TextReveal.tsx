import type { ReactNode } from "react";
import { m } from "motion/react";
import {
  EASE_SMOOTH,
  Reveal,
  useAnimationProfile,
  useOnceVisible,
  type RevealVariant,
} from "./Reveal";

interface TextRevealProps {
  children?: ReactNode;
  text?: string;
  mode?: "block" | "blur" | "words" | "chars";
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  immediate?: boolean;
}

/**
 * Progressive text reveal supporting GPU-composited slide-up entrances as well as
 * masked character and word reveals calibrated for mobile and desktop.
 */
export function TextReveal({
  children,
  text,
  mode = "block",
  as = "div",
  className = "",
  delay = 0,
  variant = "slideInUp",
  immediate = false,
}: TextRevealProps) {
  const profile = useAnimationProfile();
  const [ref, visible] = useOnceVisible<HTMLDivElement>({
    reducedMotion: profile.reducedMotion,
    immediate,
  });

  if (mode === "chars" && typeof text === "string" && !profile.isMobile && !profile.isTouch && !profile.reducedMotion) {
    const chars = Array.from(text);
    const charStep = profile.isTablet ? 0.024 : 0.03;
    const baseDelay = (profile.isTablet ? delay * 0.8 : delay) / 1000;
    const duration = profile.duration;
    const Tag = as;

    return (
      <Tag
        ref={ref as never}
        className={`split-text split-text--chars ${className}`.trim()}
      >
        <span className="sr-only">{text}</span>
        <span className="split-text__word" aria-hidden="true">
          {chars.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="split-text__mask pb-[0.06em] -mb-[0.06em]"
            >
              <m.span
                initial={profile.reducedMotion ? false : { y: profile.yOffset, opacity: 0 }}
                animate={visible ? { y: 0, opacity: 1 } : { y: profile.yOffset, opacity: 0 }}
                transition={{
                  duration,
                  delay: baseDelay + idx * charStep,
                  ease: EASE_SMOOTH,
                }}
                className="split-text__unit"
              >
                {char === " " ? "\u00A0" : char}
              </m.span>
            </span>
          ))}
        </span>
      </Tag>
    );
  }

  if (mode === "words" && typeof text === "string" && !profile.isMobile && !profile.isTouch && !profile.reducedMotion) {
    const words = text.trim().split(/\s+/);
    const wordStep = profile.isTablet ? 0.045 : 0.06;
    const baseDelay = (profile.isTablet ? delay * 0.8 : delay) / 1000;
    const duration = profile.duration;
    const Tag = as;

    return (
      <Tag ref={ref as never} className={`split-text ${className}`.trim()}>
        <span className="sr-only">{text}</span>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="split-text__mask pb-[0.06em] -mb-[0.06em]"
          >
            <m.span
              initial={profile.reducedMotion ? false : { y: profile.yOffset, opacity: 0 }}
              animate={visible ? { y: 0, opacity: 1 } : { y: profile.yOffset, opacity: 0 }}
              transition={{
                duration,
                delay: baseDelay + idx * wordStep,
                ease: EASE_SMOOTH,
              }}
              className="split-text__unit"
            >
              {word}
              {idx < words.length - 1 ? "\u00A0" : ""}
            </m.span>
          </span>
        ))}
      </Tag>
    );
  }

  const effectiveVariant: RevealVariant = mode === "blur" ? "slideInUp" : variant;

  return (
    <Reveal
      className={className}
      delay={delay}
      variant={effectiveVariant}
      immediate={immediate}
    >
      {children ?? text}
    </Reveal>
  );
}
