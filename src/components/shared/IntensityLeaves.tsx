import { Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

const labels = { 1: "Gentle", 2: "Moderate", 3: "Active" } as const;

/** Intensity 1 to 3 shown as leaf icons, with a text label for screen readers. */
export function IntensityLeaves({
  level,
  showLabel = false,
  className,
}: {
  level: 1 | 2 | 3;
  showLabel?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="sr-only">
        Intensity: {labels[level]} ({level} of 3)
      </span>
      <span aria-hidden className="inline-flex gap-0.5">
        {[1, 2, 3].map((n) => (
          <Leaf
            key={n}
            className={cn("size-4", n <= level ? "fill-sage text-sage-deep" : "text-charcoal/25")}
          />
        ))}
      </span>
      {showLabel && (
        <span aria-hidden className="text-sm">
          {labels[level]}
        </span>
      )}
    </span>
  );
}
