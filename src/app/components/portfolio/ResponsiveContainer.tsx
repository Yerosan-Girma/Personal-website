import type { ReactNode } from "react";

interface ResponsiveContainerProps {
  children: ReactNode;
  className?: string;
  framed?: boolean;
}

/** Shared reading width on mobile and framed sections on desktop. */
export function ResponsiveContainer({
  children,
  className = "",
  framed = true,
}: ResponsiveContainerProps) {
  return (
    <div className={`mobile-container w-full mx-auto px-1.5 sm:px-4 lg:px-6 relative z-10 ${className}`.trim()}>
      {framed ? <div className="section-frame">{children}</div> : children}
    </div>
  );
}
