"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { site } from "@/data/site";

/** Muted looping background video with a pause/play control. Skipped entirely for reduced motion. */
export function HeroVideo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    video.play().catch(() => setPlaying(false));
  }, [reduce]);

  if (reduce || failed) return null;

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 size-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={site.heroPoster.src}
        aria-hidden
        onError={() => setFailed(true)}
      >
        <source src={site.heroVideo} type="video/mp4" onError={() => setFailed(true)} />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={!playing}
        className="absolute bottom-6 right-5 z-20 grid size-12 place-items-center rounded-full border border-white/50 bg-charcoal/30 text-white backdrop-blur transition-colors hover:bg-charcoal/60 md:bottom-10 md:right-8"
      >
        {playing ? (
          <Pause aria-hidden className="size-5" />
        ) : (
          <Play aria-hidden className="size-5" />
        )}
        <span className="sr-only">
          {playing ? "Pause background video" : "Play background video"}
        </span>
      </button>
    </>
  );
}
