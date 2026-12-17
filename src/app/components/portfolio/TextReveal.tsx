import type { ReactNode } from "react";
import { m } from "motion/react";
import {
  EASE_OUT_EXPO,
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
 * Progressive text reveal supporting coordinated block/blur entrances as well as
 * masked character-by-character and word-by-word SplitText reveals.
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

  if (mode === "chars" && typeof text === "string") {
    const chars = Array.from(text);
    const charStep = profile.reducedMotion ? 0 : profile.isMobile ? 0.02 : 0.03;
    const baseDelay = profile.reducedMotion ? 0 : delay / 1000;
    const duration = profile.reducedMotion ? 0 : profile.isMobile ? 0.58 : 0.85;
    const Tag = as;

    return (
      <Tag
        ref={ref as never}
        className={`split-text split-text--chars ${className}`.trim()}
        aria-label={text}
      >
        <span className="split-text__word" aria-hidden="true">
          {chars.map((char, idx) => (
            <span
              key={`${char}-${idx}`}
              className="split-text__mask pb-[0.06em] -mb-[0.06em]"
            >
              <m.span
                initial={profile.reducedMotion ? false : { y: "100%", opacity: 0.001 }}
                animate={visible ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0.001 }}
                transition={{
                  duration,
                  delay: baseDelay + idx * charStep,
                  ease: EASE_OUT_EXPO,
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

  if (mode === "words" && typeof text === "string") {
    const words = text.trim().split(/\s+/);
    const wordStep = profile.reducedMotion ? 0 : profile.isMobile ? 0.035 : 0.055;
    const baseDelay = profile.reducedMotion ? 0 : delay / 1000;
    const duration = profile.reducedMotion ? 0 : profile.isMobile ? 0.58 : 0.85;
    const Tag = as;

    return (
      <Tag ref={ref as never} className={`split-text ${className}`.trim()} aria-label={text}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            aria-hidden="true"
            className="split-text__mask pb-[0.06em] -mb-[0.06em]"
          >
            <m.span
              initial={profile.reducedMotion ? false : { y: "100%", opacity: 0.001 }}
              animate={visible ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0.001 }}
              transition={{
                duration,
                delay: baseDelay + idx * wordStep,
                ease: EASE_OUT_EXPO,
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

  const effectiveVariant: RevealVariant = mode === "blur" ? "blurScaleIn" : variant;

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
