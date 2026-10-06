import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

type FloatingElementProps = {
  children: ReactNode;
  className?: string;
  variant?: "float" | "slow";
  /** Seconds — offsets the cycle so neighbouring elements don't move in sync. */
  delay?: number;
  duration?: number;
};

/**
 * Soft, endless floating motion via CSS keyframes. Decorative content only.
 * Frozen automatically for reduced motion by the global media query.
 */
export function FloatingElement({ children, className, variant = "float", delay = 0, duration }: FloatingElementProps) {
  const style: CSSProperties = { animationDelay: `${-delay}s` };
  if (duration) style.animationDuration = `${duration}s`;
  return (
    <div aria-hidden="true" className={cn(variant === "slow" ? "animate-floatSlow" : "animate-float", className)} style={style}>
      {children}
    </div>
  );
}
