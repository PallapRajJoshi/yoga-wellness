import { cn } from "@/lib/utils";

/** Hand-drawn mountain line divider. `fill` is the colour of the section below. */
export function Divider({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none relative -my-px w-full leading-[0]",
        flip && "rotate-180",
        className,
      )}
    >
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="h-12 w-full md:h-20">
        <path
          d="M0 70 L120 52 L190 60 L300 28 L380 46 L470 18 L560 42 L640 34 L760 8 L850 38 L930 30 L1030 52 L1120 24 L1210 44 L1300 36 L1440 58 L1440 90 L0 90 Z"
          fill="currentColor"
        />
        <path
          d="M0 70 L120 52 L190 60 L300 28 L380 46 L470 18 L560 42 L640 34 L760 8 L850 38 L930 30 L1030 52 L1120 24 L1210 44 L1300 36 L1440 58"
          fill="none"
          stroke="var(--color-sage)"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
