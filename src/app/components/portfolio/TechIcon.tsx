import { Code2, GitBranch, Layers, Radio } from "lucide-react";
import { TECH_ICON_PATHS } from "../../data/techIconPaths";
import { useTheme } from "../../context/ThemeContext";

const DARK_HEX_OVERRIDES: Record<string, string> = {
  PostgreSQL: "93C5FD",
  MySQL: "7DD3FC",
  Mongoose: "FCA5A5",
  CSS3: "C4B5FD",
  Bootstrap: "D8B4FE",
  "Node.js": "6EE7B7",
  TypeScript: "60A5FA",
};

const LIGHT_HEX_OVERRIDES: Record<string, string> = {
  "React.js": "0284C7",
  React: "0284C7",
  JavaScript: "B45309",
  "Tailwind CSS": "0891B2",
};

export function TechIcon({
  name,
  className = "w-4 h-4",
}: {
  name: string;
  className?: string;
}) {
  const { isDark } = useTheme();
  const entry = TECH_ICON_PATHS[name];

  if (entry) {
    if (entry.invertDark) {
      return (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`${className} shrink-0 text-foreground`}
          fill="currentColor"
        >
          <path d={entry.path} />
        </svg>
      );
    }

    const hex = isDark
      ? (DARK_HEX_OVERRIDES[name] ?? entry.hex)
      : (LIGHT_HEX_OVERRIDES[name] ?? entry.hex);

    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={`${className} shrink-0`}
        fill={`#${hex}`}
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
