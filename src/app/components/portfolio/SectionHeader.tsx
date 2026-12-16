import type { ReactNode } from "react";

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
}: SectionHeaderProps) {
  const centered = align === "center";
  const Heading = as;
  const tone = toneClassMap[accentTone];

  if (centered) {
    return (
      <div className="mb-10 sm:mb-12 text-center">
        {(eyebrow || index) && (
          <div className="flex items-center justify-center gap-3 mb-3.5">
            {eyebrow && (
              <span className="inline-flex items-center gap-2.5">
                <span aria-hidden="true" className={`w-1 h-5 rounded-full ${tone.line}`} />
                <span className={`type-micro ${tone.text}`}>{eyebrow}</span>
              </span>
            )}
          </div>
        )}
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
        {lead && (
          <p className="mt-3.5 type-body text-ink-secondary max-w-2xl mx-auto">{lead}</p>
        )}
      </div>
    );
  }

  return (
    <div className="mb-10 sm:mb-12 text-left relative">
      {index && (
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -top-2 right-0 font-display font-bold text-[7rem] lg:text-[9rem] leading-none tracking-tight text-foreground/[0.055] select-none pointer-events-none tabular-nums"
        >
          {index}
        </span>
      )}

      {(eyebrow || index) && (
        <div className="flex items-center gap-3 mb-3.5 pr-16">
          <span aria-hidden="true" className={`w-1 h-5 rounded-full ${tone.line} shrink-0`} />
          {index && (
            <span className="font-mono text-xs font-semibold text-ink-muted tabular-nums">
              {index}
            </span>
          )}
          {index && eyebrow && (
            <span aria-hidden="true" className="text-ink-muted/60 text-xs">
              /
            </span>
          )}
          {eyebrow && <span className={`type-micro ${tone.text}`}>{eyebrow}</span>}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 lg:items-end">
        <div className={lead || action ? "lg:col-span-7" : "lg:col-span-12"}>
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
        </div>

        {(lead || action) && (
          <div className="lg:col-span-5 flex flex-col items-start lg:items-end lg:text-right gap-3">
            {lead && <p className="type-body text-ink-secondary max-w-[44ch]">{lead}</p>}
            {action}
          </div>
        )}
      </div>
    </div>
  );
}
