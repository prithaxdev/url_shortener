import { useRef, useState, type ComponentProps } from "react";
import { cn, copyToClipboard } from "@/lib/utils";
import { Button } from "./button";

const RESET_MS = 2000;

/** Copies `text`. All labels share one grid cell, so the width never changes. */
const CopyButton = ({
  text,
  label,
  ...props
}: { text: string; label: string } & Omit<ComponentProps<typeof Button>, "onClick" | "children">) => {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);

  const handleCopy = async () => {
    const ok = await copyToClipboard(text);
    setState(ok ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), RESET_MS);
  };

  const labels = { idle: label, copied: "Copied", failed: "Couldn't copy" };

  return (
    <>
      <Button type="button" aria-label={label} onClick={handleCopy} {...props}>
        <span aria-hidden className="grid">
          {Object.entries(labels).map(([key, value]) => (
            <span
              key={key}
              className={cn(
                "transition-opacity duration-150 ease-[ease] [grid-area:1/1]",
                key !== state && "opacity-0",
              )}
            >
              {value}
            </span>
          ))}
        </span>
      </Button>
      <span role="status" className="sr-only">
        {state === "copied" && "Short link copied"}
        {state === "failed" &&
          "Couldn't copy. Your browser blocked clipboard access."}
      </span>
    </>
  );
};

export { CopyButton };
