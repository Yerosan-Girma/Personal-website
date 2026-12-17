import type { ReactNode } from "react";
import { ParallaxSection } from "./ParallaxSection";

interface ParallaxMediaProps {
  children: ReactNode;
  className?: string;
  distance?: number;
}

/** Restrained transform-only parallax for contained media such as the hero portrait. */
export function ParallaxMedia({ children, className = "", distance = 18 }: ParallaxMediaProps) {
  return (
    <ParallaxSection className={className} distance={distance}>
      {children}
    </ParallaxSection>
  );
}
