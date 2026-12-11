import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Rounded card with a gentle lift on hover. Add `group` behaviour via children. */
export function Card({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={cn(
        "group relative overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[0_1px_2px_rgb(46_46_46/0.04)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-24px_rgb(46_46_46/0.25)]",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
