import { cn } from "@/lib/utils";

/** Slow, endless band of words. Pauses on hover; static with reduced motion. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const sequence = items.join("  ·  ");
  return (
    <div
      className={cn(
        "group relative overflow-hidden bg-sage-deep py-6 text-white md:py-8",
        className,
      )}
    >
      <p className="sr-only">{items.join(", ")}</p>
      <div
        aria-hidden
        className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none"
      >
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="font-display whitespace-pre pr-10 text-3xl italic md:text-5xl"
          >
            {`${sequence}  ·  ${sequence}  ·  `}
          </span>
        ))}
      </div>
    </div>
  );
}
