import { cn } from "@/lib/utils";

type BreathingCircleProps = {
  className?: string;
  /** Tailwind animation class; `animate-breathe` (8s) or `animate-breathe-slow` (10s). */
  speed?: "normal" | "slow";
  tone?: "sage" | "sand" | "gold" | "light";
  rings?: boolean;
};

const tones = {
  sage: "from-sage-200/80 via-sage-100/60 to-transparent",
  sand: "from-sand-300/80 via-sand-200/60 to-transparent",
  gold: "from-gold-200/80 via-terra-100/50 to-transparent",
  light: "from-cream/25 via-sage-200/10 to-transparent",
};

/** Pulsing, breathing circle — pure CSS keyframes (transform + opacity). Decorative. */
export function BreathingCircle({ className, speed = "normal", tone = "sage", rings = true }: BreathingCircleProps) {
  const anim = speed === "slow" ? "animate-breathe-slow" : "animate-breathe";
  return (
    <div aria-hidden="true" className={cn("pointer-events-none relative aspect-square", className)}>
      <div className={cn("absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--tw-gradient-stops))]", tones[tone], anim)} />
      {rings && (
        <>
          <div className={cn("absolute inset-[12%] rounded-full border border-sage-300/50", anim)} style={{ animationDelay: "-1.2s" }} />
          <div className={cn("absolute inset-[26%] rounded-full border border-gold-300/50", anim)} style={{ animationDelay: "-2.4s" }} />
        </>
      )}
    </div>
  );
}
