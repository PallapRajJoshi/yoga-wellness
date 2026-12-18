import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-11 items-center gap-2.5 rounded-full", className)}
      aria-label={`${site.name}, home`}
    >
      <svg viewBox="0 0 40 40" aria-hidden className="size-9 shrink-0">
        <circle
          cx="20"
          cy="20"
          r="19"
          fill="none"
          stroke={light ? "currentColor" : "var(--color-sage-deep)"}
          strokeWidth="1.5"
        />
        <circle cx="26" cy="13" r="3.2" fill="var(--color-leaf)" />
        <path
          d="M5 28 L14 17 L19 23 L24 16 L35 28"
          fill="none"
          stroke={light ? "currentColor" : "var(--color-sage-deep)"}
          strokeWidth="1.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={cn(
          "whitespace-nowrap font-display text-[1.45rem] font-semibold tracking-tight sm:text-[1.6rem]",
          light ? "text-white" : "text-charcoal",
        )}
      >
        Wellness{" "}
        <span className={cn("font-normal italic", light ? "text-white/85" : "text-sage-deep")}>
          with
        </span>{" "}
        Jayanti
      </span>
    </Link>
  );
}
