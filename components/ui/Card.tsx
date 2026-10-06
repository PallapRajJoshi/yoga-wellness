import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: ReactNode;
  className?: string;
  /** Disable the hover lift (e.g. for the slower seniors page). */
  lift?: boolean;
  as?: "div" | "article" | "li";
};

/**
 * Surface with hover lift (translateY(-8px)) and a growing shadow.
 * The bigger shadow lives on its own layer and fades in — opacity, not box-shadow, is animated.
 * To make a whole card clickable, give its main link the `stretched-link` class.
 */
export function Card({ children, className, lift = true, as = "article" }: CardProps) {
  const Tag = as;
  const body = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-lift opacity-0 transition-opacity duration-500 ease-calm group-hover:opacity-100 group-focus-within:opacity-100"
      />
      {children}
    </>
  );
  const classes = cn(
    "group relative flex flex-col rounded-3xl bg-cream-50 shadow-soft ring-1 ring-forest/5",
    lift && "transition-transform duration-500 ease-calm hover:-translate-y-2 focus-within:-translate-y-2",
    className,
  );
  return <Tag className={classes}>{body}</Tag>;
}

type CardImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  children?: ReactNode;
};

/** Image area with hover zoom. Give it an aspect ratio via className. */
export function CardImage({ src, alt, className, sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw", priority, children }: CardImageProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-t-3xl", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        preload={priority}
        className="object-cover transition-transform duration-[1.2s] ease-calm group-hover:scale-[1.07]"
      />
      {children}
    </div>
  );
}

export function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-1 flex-col p-6 md:p-7", className)}>{children}</div>;
}
