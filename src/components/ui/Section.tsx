import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Container } from "./Container";

type Tone = "sand" | "white" | "sage" | "sand-50";

const tones: Record<Tone, string> = {
  sand: "bg-sand grain",
  "sand-50": "bg-sand-50",
  white: "bg-white",
  sage: "bg-sage-100",
};

interface SectionProps {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
  containerClassName?: string;
  labelledBy?: string;
}

export function Section({
  children,
  tone = "sand",
  id,
  className,
  containerClassName,
  labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-16 md:py-24 lg:py-32", tones[tone], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
