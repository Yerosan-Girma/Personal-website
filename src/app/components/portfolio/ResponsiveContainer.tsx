import type { ReactNode } from "react";

interface ResponsiveContainerProps {
  children: ReactNode;
  className?: string;
}

/** Keep the reading width independent of any cards inside the section. */
export function ResponsiveContainer({
  children,
  className = "",
}: ResponsiveContainerProps) {
  return (
    <div className={`mobile-container w-full max-w-[1320px] mx-auto lg:px-[clamp(3rem,5vw,5rem)] relative z-10 ${className}`.trim()}>
      {children}
    </div>
  );
}
