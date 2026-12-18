"use client";

import { Clock, Pause, Play } from "lucide-react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Reel } from "@/data/reels";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BreathingHalo } from "@/components/motion/BreathingHalo";
import { cn } from "@/lib/utils";

/**
 * One clip in a phone frame.
 * - Plays (muted, looping) only while at least 60% of it is on screen, and pauses when it leaves.
 *   Nothing is downloaded until then.
 * - Tap or press the clip to pause or play. Reduced motion: it never starts by itself.
 * - Enters with a spring and a tilt, then drifts at its own speed while scrolling (wide screens).
 */
function ReelCard({ reel, index, count }: { reel: Reel; index: number; count: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const wide = useMediaQuery("(min-width: 768px)");
  const visible = useInView(ref, { amount: 0.6 });
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  const featured = index === Math.floor(count / 2);
  const tilt = !wide ? 0 : index < count / 2 - 0.5 ? -3 : index > count / 2 - 0.5 ? 3 : 0;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const range = featured ? 64 : 28;
  const driftY = useTransform(scrollYProgress, [0, 1], [range, -range]);

  const progress = useMotionValue(0);
  const smooth = useSpring(progress, { stiffness: 220, damping: 32 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible && !reduce && !userPaused) void video.play().catch(() => {});
    else if (!visible) video.pause();
  }, [visible, reduce, userPaused]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      void video.play().catch(() => {});
    } else {
      setUserPaused(true);
      video.pause();
    }
  };

  return (
    <motion.li
      ref={ref}
      style={reduce || !wide ? undefined : { y: driftY }}
      className="w-[68vw] max-w-[17.5rem] shrink-0 snap-center md:w-auto md:max-w-none"
    >
      <motion.figure
        data-reveal
        initial={{ opacity: 0, y: 70, rotate: tilt * 2.5, scale: 0.92 }}
        whileInView={{ opacity: 1, y: 0, rotate: tilt, scale: 1 }}
        whileHover={reduce ? undefined : { y: -8, rotate: 0 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ type: "spring", stiffness: 90, damping: 16, delay: index * 0.12 }}
        className={cn(
          "relative mx-auto max-w-[19rem] md:max-w-none",
          featured && "md:scale-[1.06]",
        )}
      >
        {featured && <BreathingHalo className="-inset-3 rounded-[2.9rem]" rings={1} />}

        <div className="relative rounded-[2.4rem] bg-charcoal p-2 shadow-[0_40px_70px_-35px_rgb(0_0_0/0.7)] ring-1 ring-white/15">
          <div className="relative aspect-[9/16] overflow-hidden rounded-[1.9rem] bg-charcoal">
            <video
              ref={videoRef}
              src={reel.src}
              poster={reel.poster.src}
              className="absolute inset-0 size-full object-cover"
              muted
              loop
              playsInline
              preload="none"
              aria-label={`${reel.title}. ${reel.poster.alt}`}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setFailed(true)}
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                progress.set(v.duration ? v.currentTime / v.duration : 0);
              }}
            />

            {/* Camera pill, for the phone look */}
            <span
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-2.5 h-5 w-20 -translate-x-1/2 rounded-full bg-black/80"
            />

            {/* Tap anywhere on the clip to pause or play */}
            {!failed && (
              <button
                type="button"
                onClick={toggle}
                className="group absolute inset-0 grid place-items-center focus-visible:outline-offset-[-6px]"
              >
                <span className="sr-only">
                  {playing ? "Pause" : "Play"} clip: {reel.title}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "grid size-16 place-items-center rounded-full bg-white/90 text-sage-deep shadow-xl transition-[opacity,transform] duration-500 ease-[var(--ease-calm)]",
                    playing
                      ? "scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-90 group-focus-visible:scale-100 group-focus-visible:opacity-90"
                      : "scale-100 opacity-100",
                  )}
                >
                  {playing ? <Pause className="size-7" /> : <Play className="ml-1 size-7" />}
                </span>
              </button>
            )}

            {/* Progress */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-4 bottom-3 h-0.5 overflow-hidden rounded-full bg-white/30"
            >
              <motion.div className="h-full origin-left bg-white" style={{ scaleX: smooth }} />
            </div>
          </div>
        </div>

        <figcaption className="mt-6 px-2 text-center">
          <h3 className="text-2xl leading-tight md:text-3xl">{reel.title}</h3>
          <p className="mx-auto mt-2 max-w-[16rem] text-base text-white/80">{reel.text}</p>
          <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-white/70">
            <Clock aria-hidden className="size-4" />
            {reel.length}
          </p>
        </figcaption>
      </motion.figure>
    </motion.li>
  );
}

/** Phone-frame clips: a swipeable row on small screens, a staggered row of three on wide ones. */
export function ReelsStrip({ reels }: { reels: Reel[] }) {
  const reduce = useReducedMotion();
  return (
    <div className="relative isolate">
      <motion.span
        aria-hidden
        className="absolute -left-24 top-0 -z-10 size-80 rounded-full bg-white/10 blur-3xl"
        animate={reduce ? undefined : { x: [0, 30, 0], y: [0, 36, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        aria-hidden
        className="absolute -right-20 bottom-0 -z-10 size-96 rounded-full bg-leaf/25 blur-3xl"
        animate={reduce ? undefined : { x: [0, -34, 0], y: [0, -30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <ul
        aria-label="Video clips"
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[16vw] pb-4 pt-4 [scrollbar-width:none] sm:-mx-8 md:mx-0 md:grid md:grid-cols-3 md:items-center md:gap-10 md:overflow-visible md:px-0 md:pb-0 md:pt-0 lg:gap-16 [&::-webkit-scrollbar]:hidden"
      >
        {reels.map((reel, i) => (
          <ReelCard key={reel.id} reel={reel} index={i} count={reels.length} />
        ))}
      </ul>
    </div>
  );
}
