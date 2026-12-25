import type { ReactNode } from "react";
import { StaggerContainer, StaggerItem } from "./Reveal";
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
      <StaggerContainer immediate={immediate} className="mb-10 sm:mb-12 text-center">
        {(eyebrow || index) && (
          <StaggerItem className="flex items-center justify-center gap-3 mb-3.5">
            {eyebrow && (
              <span className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className={`w-1 h-5 rounded-full ${tone.line}`} />
                <span className={`type-micro ${tone.text}`}>{eyebrow}</span>
              </span>
            )}
          </StaggerItem>
        )}
        <StaggerItem>
          <Heading className="type-section text-foreground">
            {title}
            {titleAccent && (
              <>
                {" "}
                <span className={`font-bold ${tone.text}`}>
                  {titleAccent}
                </span>
              </>
            )}
          </Heading>
        </StaggerItem>
        {lead && (
          <StaggerItem>
            <p className="mt-3.5 type-body text-ink-secondary max-w-2xl mx-auto">{lead}</p>
          </StaggerItem>
        )}
      </StaggerContainer>
    );
  }

  return (
    <StaggerContainer immediate={immediate} className="mb-9 sm:mb-12 text-left relative">
      {index && (
        <ParallaxSection
          distance={24}
          className="hidden sm:block absolute -top-3 right-0 pointer-events-none select-none"
        >
          <span
            aria-hidden="true"
            className="block font-display font-extrabold text-[5.5rem] lg:text-[7.5rem] leading-none tracking-[-0.05em] text-foreground/[0.085] tabular-nums"
          >
            {index}
          </span>
        </ParallaxSection>
      )}

      {(eyebrow || index) && (
        <StaggerItem className="flex items-center gap-2.5 mb-3 sm:mb-3.5 pr-2 sm:pr-16">
          <span aria-hidden="true" className={`w-6 h-[2px] rounded-full ${tone.line} opacity-80 shrink-0`} />
          {index && (
            <span className="font-mono text-sm sm:text-xs font-bold text-ink-muted tabular-nums">
              {index}
            </span>
          )}
          {index && eyebrow && (
            <span aria-hidden="true" className="text-ink-muted/60 text-sm sm:text-xs">
              /
            </span>
          )}
          {eyebrow && <span className={`type-micro ${tone.text}`}>{eyebrow}</span>}
        </StaggerItem>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-10 lg:items-end">
        <StaggerItem className={lead || action ? "lg:col-span-7" : "lg:col-span-12"}>
          <Heading className="type-section text-foreground">
            {title}
            {titleAccent && (
              <>
                {" "}
                <span className={`font-bold ${tone.text}`}>
                  {titleAccent}
                </span>
              </>
            )}
          </Heading>
        </StaggerItem>

        {(lead || action) && (
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right gap-3">
            {lead && (
              <StaggerItem>
                <p className="type-body text-ink-secondary max-w-[48ch]">{lead}</p>
              </StaggerItem>
            )}
            {action && <StaggerItem>{action}</StaggerItem>}
          </div>
        )}
      </div>
    </StaggerContainer>
  );
}
