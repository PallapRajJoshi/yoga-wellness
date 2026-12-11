import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "sage" | "sand" | "terracotta" | "outline" | "white";

const tones: Record<BadgeTone, string> = {
  sage: "bg-sage-100 text-sage-deep",
  sand: "bg-sand text-charcoal",
  terracotta: "bg-terracotta-deep text-white",
  outline: "border border-charcoal/25 text-charcoal",
  white: "bg-white/90 text-charcoal backdrop-blur",
};

export function Badge({
  children,
  tone = "sage",
  className,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium leading-tight",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
