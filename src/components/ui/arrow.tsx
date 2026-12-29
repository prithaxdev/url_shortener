import { cn } from "@/lib/utils";

/** Drawn, because the Inter subset has no arrow glyph */
const Arrow = ({ className }: { className?: string }) => (
  <svg
    role="img"
    aria-label="to"
    viewBox="0 0 20 12"
    fill="none"
    stroke="currentColor"
    className={cn("inline-block h-[0.42em] w-auto", className)}
  >
    <path d="M0 6h19M14 1l5 5-5 5" strokeWidth="1" />
  </svg>
);

export { Arrow };
