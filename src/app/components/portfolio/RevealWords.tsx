import type { CSSProperties } from "react";

export function RevealWords({ text, offset = 0 }: { text: string; offset?: number }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className="word-mask">
        <span
          className="heading-word"
          style={{ "--word-index": index + offset } as CSSProperties}
        >
          {word}
        </span>
      </span>
    </span>
  ));
}
