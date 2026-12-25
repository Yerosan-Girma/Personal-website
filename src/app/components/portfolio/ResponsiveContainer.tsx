import type { ReactNode } from "react";

interface ResponsiveContainerProps {
  children: ReactNode;
  className?: string;
  framed?: boolean;
}

/**
 * Fluid container matching the portfolio's architectural slab spacing across
 * 320px-1920px viewports without causing horizontal overflow.
 */
export function ResponsiveContainer({
  children,
  className = "",
  framed = true,
}: ResponsiveContainerProps) {
  return (
    <div className={`w-full mx-auto px-1.5 sm:px-4 lg:px-6 relative z-10 ${className}`.trim()}>
      {framed ? <div className="section-frame">{children}</div> : children}
    </div>
  );
}
