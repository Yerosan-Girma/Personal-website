import type { CSSProperties } from "react";

interface BeamBorderProps {
  colorFrom?: string;
  colorTo?: string;
  duration?: number;
  thickness?: number;
  arc?: number;
  radius?: number | string;
  className?: string;
}

export function BeamBorder({
  colorFrom = "var(--primary)",
  colorTo = "var(--accent-violet)",
  duration = 6,
  thickness = 1.75,
  arc = 135,
  radius,
  className = "",
}: BeamBorderProps) {
  const style = {
    "--beam-from": colorFrom,
    "--beam-to": colorTo,
    "--beam-duration": `${duration}s`,
    "--beam-thickness": `${thickness}px`,
    "--beam-arc": `${arc}deg`,
    ...(radius != null
      ? { "--beam-radius": typeof radius === "number" ? `${radius}px` : radius }
      : {}),
  } as CSSProperties;

  return <span aria-hidden="true" className={`beam ${className}`} style={style} />;
}
