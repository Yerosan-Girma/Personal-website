interface SectionHeaderProps {
  index?: string;
  eyebrow?: string;
  title: string;
  titleAccent?: string;
  lead?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  titleAccent,
  lead,
  align = "left",
  as = "h2",
}: SectionHeaderProps) {
  const centered = align === "center";
  const Heading = as;

  return (
    <div className={`mb-10 sm:mb-14 ${centered ? "text-center" : "text-left"}`}>
      {(eyebrow || index) && (
        <div
          className={`flex items-center gap-3 mb-3.5 ${
            centered ? "justify-center" : ""
          }`}
        >
          {index && (
            <span className="font-mono text-xs font-semibold text-accent-warm tabular-nums">
              {index}
            </span>
          )}
          {index && eyebrow && (
            <span aria-hidden="true" className="w-6 h-px bg-border-strong" />
          )}
          {eyebrow && <span className="type-micro text-primary">{eyebrow}</span>}
        </div>
      )}

      <Heading className="type-section text-foreground">
        {title}
        {titleAccent && (
          <>
            {" "}
            <span className="font-editorial text-[1.12em] font-normal text-primary">
              {titleAccent}
            </span>
          </>
        )}
      </Heading>

      {lead && (
        <p
          className={`mt-3.5 type-body text-ink-secondary max-w-2xl ${
            centered ? "mx-auto" : ""
          }`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
