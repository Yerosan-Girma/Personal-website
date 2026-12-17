import type { ReactNode } from "react";
import { FadeIn, SlideUp } from "./Reveal";
import { TextReveal } from "./TextReveal";
import { ParallaxSection } from "./ParallaxSection";

interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  lead?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
  accentTone?: "primary" | "violet" | "emerald";
  action?: ReactNode;
  immediate?: boolean;
}

const toneClassMap = {
  primary: {
    text: "text-primary",
    line: "bg-primary",
  },
  violet: {
    text: "text-accent-violet",
    line: "bg-accent-violet",
  },
  emerald: {
    text: "text-accent-emerald",
    line: "bg-accent-emerald",
  },
} as const;

export function SectionHeader({
  index,
  eyebrow,
  title,
  titleAccent,
  lead,
  align = "left",
  as = "h2",
  accentTone = "primary",
  action,
  immediate = false,
}: SectionHeaderProps) {
  const centered = align === "center";
  const Heading = as;
  const tone = toneClassMap[accentTone];

  if (centered) {
    return (
      <div className="mb-10 sm:mb-12 text-center">
        {(eyebrow || index) && (
          <FadeIn immediate={immediate} className="flex items-center justify-center gap-3 mb-3.5">
            {eyebrow && (
              <span className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className={`w-1 h-5 rounded-full ${tone.line}`} />
                <span className={`type-micro ${tone.text}`}>{eyebrow}</span>
              </span>
            )}
          </FadeIn>
        )}
        <TextReveal mode="blur" delay={50} immediate={immediate}>
          <Heading className="type-section text-foreground">
            {title}
            {titleAccent && (
              <>
                {" "}
                <span className={`font-editorial text-[1.12em] font-normal ${tone.text}`}>
                  {titleAccent}
                </span>
              </>
            )}
          </Heading>
        </TextReveal>
        {lead && (
          <SlideUp delay={120} immediate={immediate}>
            <p className="mt-3.5 type-body text-ink-secondary max-w-2xl mx-auto">{lead}</p>
          </SlideUp>
        )}
      </div>
    );
  }

  return (
    <div className="mb-10 sm:mb-12 text-left relative">
      {index && (
        <ParallaxSection
          distance={24}
          className="hidden sm:block absolute -top-3 right-0 pointer-events-none select-none"
        >
          <FadeIn delay={60} immediate={immediate}>
            <span
              aria-hidden="true"
              className="block font-display font-extrabold text-[5.5rem] lg:text-[7.5rem] leading-none tracking-[-0.05em] text-foreground/[0.065] tabular-nums"
            >
              {index}
            </span>
          </FadeIn>
        </ParallaxSection>
      )}

      {(eyebrow || index) && (
        <FadeIn immediate={immediate} className="flex items-center gap-2.5 mb-3.5 pr-16">
          <span aria-hidden="true" className={`w-6 h-[2px] rounded-full ${tone.line} opacity-80 shrink-0`} />
          {index && (
            <span className="font-mono text-xs font-bold text-ink-muted tabular-nums">
              {index}
            </span>
          )}
          {index && eyebrow && (
            <span aria-hidden="true" className="text-ink-muted/60 text-xs">
              /
            </span>
          )}
          {eyebrow && <span className={`type-micro ${tone.text}`}>{eyebrow}</span>}
        </FadeIn>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 lg:items-end">
        <div className={lead || action ? "lg:col-span-7" : "lg:col-span-12"}>
          <TextReveal mode="blur" delay={60} immediate={immediate}>
            <Heading className="type-section text-foreground">
              {title}
              {titleAccent && (
                <>
                  {" "}
                  <span className={`font-editorial text-[1.12em] font-normal ${tone.text}`}>
                    {titleAccent}
                  </span>
                </>
              )}
            </Heading>
          </TextReveal>
        </div>

        {(lead || action) && (
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right gap-3">
            {lead && (
              <SlideUp delay={130} immediate={immediate}>
                <p className="type-body text-ink-secondary max-w-[44ch]">{lead}</p>
              </SlideUp>
            )}
            {action && (
              <FadeIn delay={180} immediate={immediate}>
                {action}
              </FadeIn>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
