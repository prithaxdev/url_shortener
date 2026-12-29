import { memo, type CSSProperties } from "react";
import { Fade } from "@/components/ui/fade";
import { cn } from "@/lib/utils";

interface CharGridProps {
  text: string;
  /** What the grid spells out, for screen readers */
  label: string;
  /** Squares to draw at least; the last row is always filled up */
  min: number;
  /** Squares per full row at the widest layout */
  columns: number;
  /** Where the short code starts; everything from here on is highlighted */
  codeFrom?: number;
  dead?: boolean;
  /** When this changes, the code is stamped in square by square */
  stamp?: string;
  /** Hairlines on the top and left instead of the bottom and right */
  edge?: "top" | "bottom";
  step?: number;
  className?: string;
}

/** A URL written out one character per square. */
const CharGrid = memo<CharGridProps>(
  ({
    text,
    label,
    min,
    columns,
    codeFrom = Infinity,
    dead = false,
    stamp,
    edge = "bottom",
    step,
    className,
  }) => {
    const count = Math.max(min, Math.ceil(text.length / columns) * columns);

    return (
      <Fade
        role="img"
        aria-label={label}
        step={step}
        className={cn("chars-fade grid", edge === "top" && "chars-top", className)}
      >
        {Array.from({ length: count }, (_, i) => {
          const isCode = i >= codeFrom && i < text.length;
          const stamped = isCode && stamp !== undefined;
          return (
            <span
              key={stamped ? `${stamp}-${i}` : i}
              className={cn(
                "char",
                isCode && (dead ? "char-dead" : "char-code"),
                stamped && "char-stamp",
              )}
              style={{ "--n": stamped ? i - codeFrom : i } as CSSProperties}
            >
              {text[i]}
            </span>
          );
        })}
      </Fade>
    );
  },
);

export default CharGrid;
