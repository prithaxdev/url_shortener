import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap transition-[opacity,background-color,color] duration-150 ease-[ease]",
  {
    variants: {
      variant: {
        // The one solid action in view
        default:
          "rounded-[6px] bg-ink text-ground hover:opacity-80 active:opacity-65",
        // Square buttons that fill a cell of the frame. They darken by mixing,
        // since fading would let the frame's line colour through.
        cell: "bg-ground text-ink hover:bg-cell-hover active:bg-panel-raised focus-visible:-outline-offset-4 disabled:bg-ground disabled:text-ink-soft",
        cellSolid:
          "bg-ink text-ground hover:bg-[color-mix(in_srgb,var(--ink)_80%,var(--ground))] active:bg-[color-mix(in_srgb,var(--ink)_65%,var(--ground))] focus-visible:outline-ground focus-visible:-outline-offset-4",
      },
      size: {
        default: "h-11 px-4 text-label",
        cell: "px-4 py-7 text-h18",
        hero: "min-h-22 px-8 text-h22",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button }
