import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Our type styles are font sizes; without this, tailwind-merge reads
// `text-label` as a color and drops it next to `text-ink`
const twMerge = extendTailwindMerge({
  extend: {
    theme: { text: ["caption", "label", "body", "lead", "h18", "h22", "h28"] },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
