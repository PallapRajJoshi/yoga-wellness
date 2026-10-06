import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/** Wordmark with a small lotus mark. */
export function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — home`}
      className={cn("group inline-flex items-center gap-2.5", tone === "light" ? "text-cream" : "text-forest", className)}
    >
      <svg viewBox="0 0 40 40" className="size-9 shrink-0 transition-transform duration-700 ease-calm group-hover:rotate-[8deg]" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="none" stroke="currentColor" strokeOpacity=".18" />
        <path d="M20 9c3.2 3.6 3.2 9.6 0 15.4-3.2-5.8-3.2-11.8 0-15.4Z" fill="#C9A45C" />
        <path d="M20 24.4C16 22.8 12.6 19 12 14.6c4.3.5 7.3 4.3 8 9.8Z" fill="#C77D5C" fillOpacity=".8" />
        <path d="M20 24.4c4-1.6 7.4-5.4 8-9.8-4.3.5-7.3 4.3-8 9.8Z" fill="#C77D5C" fillOpacity=".8" />
        <path d="M10 27.5c3.5 1.8 6.8 2.6 10 2.6s6.5-.8 10-2.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span className="font-serif text-[1.45rem] font-medium leading-none tracking-tight">
        Yoga <span className="italic text-terra-500">&amp;</span> Wellness
      </span>
    </Link>
  );
}
