import { Code2, GitBranch, Layers, Radio } from "lucide-react";
import { TECH_ICON_PATHS } from "../../data/techIconPaths";

export function TechIcon({
  name,
  className = "w-4 h-4",
}: {
  name: string;
  className?: string;
}) {
  const entry = TECH_ICON_PATHS[name];

  if (entry) {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`${className} shrink-0 ${entry.invertDark ? "text-foreground" : ""}`}
        fill={entry.invertDark ? "currentColor" : `#${entry.hex}`}
      >
        <path d={entry.path} />
      </svg>
    );
  }

  if (name === "WebSockets") {
    return <Radio className={`${className} text-primary shrink-0`} strokeWidth={2.1} aria-hidden="true" />;
  }
  if (name === "REST APIs") {
    return <Layers className={`${className} text-primary shrink-0`} strokeWidth={2.1} aria-hidden="true" />;
  }
  if (name === "MVC Pattern") {
    return <GitBranch className={`${className} text-primary shrink-0`} strokeWidth={2.1} aria-hidden="true" />;
  }
  return <Code2 className={`${className} text-primary shrink-0`} strokeWidth={2.1} aria-hidden="true" />;
}
