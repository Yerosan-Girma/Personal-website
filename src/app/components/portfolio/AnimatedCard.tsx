import type { ReactNode } from "react";

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  as?: "article" | "div";
}

/**
 * Reusable elevated card wrapper preserving the 4px primary left border,
 * optional desktop-only 3D tilt (<= 3.5 deg), and crisp touch feedback.
 */
export function AnimatedCard({
  children,
  className = "",
  tilt = true,
  as = "article",
}: AnimatedCardProps) {
  const Tag = as;
  return (
    <Tag
      {...(tilt ? { "data-tilt": "" } : {})}
      className={`card-base ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
