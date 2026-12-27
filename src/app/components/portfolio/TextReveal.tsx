import type { ReactNode } from "react";
import { useOnceVisible } from "./Reveal";

/** Move a whole heading together without masking glyphs or dimming its text. */
export function TextReveal({
  as: Tag, children, className = "", immediate = false,
}: {
  as: "h1" | "h2";
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}) {
  const [ref, seen] = useOnceVisible<HTMLHeadingElement>({ immediate });
  return (
    <Tag ref={ref} className={`${className} ${seen && !immediate ? "heading-in" : ""}`}>
      {children}
    </Tag>
  );
}
