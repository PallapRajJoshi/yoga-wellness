import { cn } from "@/lib/utils";
import { Parallax } from "./Parallax";

/** Layered mountain silhouettes that drift at different speeds. Decorative only. */
export function MountainLayers({
  className,
  tone = "sand",
}: {
  className?: string;
  tone?: "sand" | "white";
}) {
  const front = tone === "sand" ? "var(--color-sand)" : "var(--color-white)";
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-x-0 bottom-0 h-40 overflow-hidden md:h-64",
        className,
      )}
    >
      <Parallax offset={50} className="absolute inset-x-0 bottom-0">
        <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="h-40 w-full md:h-64">
          <path
            d="M0 160 L140 90 L260 140 L420 40 L560 120 L700 60 L860 130 L1000 50 L1160 120 L1300 80 L1440 130 L1440 260 L0 260 Z"
            fill="var(--color-sage)"
            fillOpacity="0.35"
          />
        </svg>
      </Parallax>
      <Parallax offset={25} className="absolute inset-x-0 bottom-0">
        <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="h-32 w-full md:h-52">
          <path
            d="M0 190 L180 120 L320 170 L480 100 L640 180 L780 110 L960 170 L1120 100 L1280 160 L1440 120 L1440 260 L0 260 Z"
            fill="var(--color-sage-deep)"
            fillOpacity="0.35"
          />
        </svg>
      </Parallax>
      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-20 w-full md:h-28"
      >
        <path
          d="M0 200 L200 160 L360 190 L560 140 L760 200 L940 150 L1120 190 L1300 160 L1440 180 L1440 260 L0 260 Z"
          fill={front}
        />
      </svg>
    </div>
  );
}
