import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  text?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  text,
  align = "left",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("section-heading", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <Tag
        id={id}
        className={cn(
          Tag === "h1"
            ? "text-[3.25rem] md:text-7xl lg:text-[4.75rem]"
            : "text-4xl md:text-5xl lg:text-[3.5rem]",
          "font-medium",
        )}
      >
        {title}
      </Tag>
      {text && (
        <p
          className={cn(
            "measure mt-5 text-lg text-charcoal/85 md:text-xl",
            align === "center" && "mx-auto",
          )}
        >
          {text}
        </p>
      )}
    </div>
  );
}
