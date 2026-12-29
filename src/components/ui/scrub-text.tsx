import type { CSSProperties } from "react";

/** Paragraph whose words reach full ink one after another while it scrolls by */
const ScrubText = ({ text, className }: { text: string; className?: string }) => (
  <p className={`scrub ${className ?? ""}`}>
    {text.split(" ").map((word, i) => (
      <span key={i} className="scrub-word" style={{ "--n": i } as CSSProperties}>
        {word}{" "}
      </span>
    ))}
  </p>
);

export { ScrubText };
