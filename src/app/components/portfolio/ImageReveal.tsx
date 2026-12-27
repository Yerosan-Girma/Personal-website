import type { ReactNode } from "react";
import { useOnceVisible } from "./Reveal";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}

/** Zoom inside the reserved media box without moving the surrounding copy. */
export function ImageReveal({ children, className = "", immediate }: ImageRevealProps) {
  const [ref, seen] = useOnceVisible({ immediate });
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className={`h-full w-full ${seen ? "image-in" : ""}`}>{children}</div>
    </div>
  );
}
