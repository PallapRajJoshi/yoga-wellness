import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach tailwind-merge about our custom tokens so `text-display-md text-cream` keeps both.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display-xl", "display-lg", "display-md", "display-sm"] }],
      shadow: [{ shadow: ["soft", "lift", "glow"] }],
      animate: [{ animate: ["breathe", "breathe-slow", "float", "floatSlow", "pulseSoft", "gradientShift", "marquee", "crossfade", "breatheIn", "breatheOut", "scrollCue"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Shared easing used across Motion animations (matches Tailwind's `ease-calm`). */
export const EASE_CALM = [0.22, 1, 0.36, 1] as const;

export function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
