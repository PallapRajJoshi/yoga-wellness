"use client";

import dynamic from "next/dynamic";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

// lottie-web is large — only download it once an animation is near the viewport.
const Lottie = dynamic(() => import("lottie-react").then((m) => m.Lottie), { ssr: false });

type LottiePlayerProps = {
  /** Path to a Lottie JSON file in /public, e.g. "/lottie/lotus.json" (swap for your own). */
  src: string;
  className?: string;
  loop?: boolean;
  /** Decorative by default; pass a label if the animation conveys meaning. */
  label?: string;
};

/** Lazily loaded Lottie animation. Holds the first frame for reduced motion. */
export function LottiePlayer({ src, className, loop = true, label }: LottiePlayerProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0, rootMargin: "200px" });
  const reduced = useReducedMotion();

  return (
    <div
      ref={ref}
      className={cn("relative", className)}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {inView && <Lottie src={src} autoplay={!reduced} loop={reduced ? false : loop} />}
    </div>
  );
}
