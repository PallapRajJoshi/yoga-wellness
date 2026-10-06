import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = {
  children: ReactNode;
  tone?: "sage" | "terra" | "gold" | "outline" | "light";
  className?: string;
};

const tones = {
  sage: "bg-sage-100 text-sage-700",
  terra: "bg-terra-100 text-terra-700",
  gold: "bg-gold-100 text-gold-600 ring-1 ring-gold-300/60",
  outline: "border border-forest/15 text-forest",
  light: "bg-cream/90 text-forest backdrop-blur",
};

export function Badge({ children, tone = "sage", className }: BadgeProps) {
  return (
    <span className={cn("inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide", tones[tone], className)}>
      {children}
    </span>
  );
}
