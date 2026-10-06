import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GradientBackgroundProps = {
  children?: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  as?: "div" | "section";
  id?: string;
  "aria-labelledby"?: string;
};

/**
 * Section wrapper with a gently drifting gradient (`.bg-gradient-move` utility).
 * The gradient layer moves by transform only and stops for reduced motion.
 */
export function GradientBackground({ children, className, tone = "light", as = "div", ...rest }: GradientBackgroundProps) {
  const Tag = as;
  return (
    <Tag className={cn("bg-gradient-move", tone === "dark" && "bg-gradient-move-dark", className)} {...rest}>
      {children}
    </Tag>
  );
}
