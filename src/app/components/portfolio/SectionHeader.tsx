import { RevealWords } from "./RevealWords";
import type { ReactNode } from "react";
import { useOnceVisible } from "./Reveal";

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

export function AnimatedHeading({ as: Heading = "h2", title, titleAccent, accentTone = "primary", className }:
  Pick<SectionHeaderProps, "as" | "title" | "titleAccent" | "accentTone"> & { className?: string }
) {
  return (
    <Heading className={className}>
      <RevealWords text={title} />
      {titleAccent && (
        <span className={`font-extrabold ${toneClassMap[accentTone].text}`}>
          {" "}<RevealWords text={titleAccent} offset={title.split(" ").length} />
        </span>
      )}
    </Heading>
  );
}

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
  const tone = toneClassMap[accentTone];
  const [ref, seen] = useOnceVisible({ immediate: immediate || as === "h1" });

  return (
    <div ref={ref} className={`section-intro ${seen ? "section-intro-in" : ""} relative mb-6 sm:mb-12 ${centered ? "text-center" : "text-left"}`}>
      {!centered && index && (
        <div className="hidden sm:block absolute -top-3 right-0 pointer-events-none select-none">
          <span
            aria-hidden="true"
            className="block font-display font-extrabold text-[5.5rem] lg:text-[7.5rem] leading-none tracking-[-0.05em] text-foreground/[0.085] tabular-nums"
          >
            {index}
          </span>
        </div>
      )}

      {(eyebrow || index) && (
        <div className={`section-intro-eyebrow flex items-center gap-2.5 mb-2.5 sm:mb-3.5 ${centered ? "justify-center" : "pr-2 sm:pr-16"}`}>
          <span
            aria-hidden="true"
            className={`rounded-full shrink-0 ${tone.line} ${centered ? "w-1 h-5" : "w-6 h-0.5 opacity-80"}`}
          />
          {!centered && index && (
            <span className="font-mono text-sm sm:text-xs font-bold text-ink-muted tabular-nums">
              {index}
            </span>
          )}
          {!centered && index && eyebrow && <span aria-hidden="true" className="text-ink-muted">/</span>}
          {eyebrow && <span className={`type-micro ${tone.text}`}>{eyebrow}</span>}
        </div>
      )}

      <div className={centered ? "" : "grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-10 lg:items-end"}>
        <AnimatedHeading
          as={as} title={title} titleAccent={titleAccent} accentTone={accentTone}
          className={`section-intro-heading ${as === "h1" ? "archive-heading" : "type-section"} text-foreground ${lead || action ? "lg:col-span-7" : "lg:col-span-12"}`}
        />
        {(lead || action) && (
          <div className={`section-intro-lead ${centered ? "mt-3.5 max-w-2xl mx-auto" : "lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right gap-3"}`}>
            {lead && <p className="type-body text-ink-secondary max-w-[48ch]">{lead}</p>}
            {action}
          </div>
        )}
      </div>
    </div>
  );
}
