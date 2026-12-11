"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { ImageAsset } from "@/types";

/** Poster with a play button. Loads the video only when the visitor asks for it. */
export function SampleVideo({
  poster,
  src,
  title,
}: {
  poster: ImageAsset;
  src: string;
  title: string;
}) {
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <div className="relative aspect-video overflow-hidden rounded-[var(--radius-image)] bg-charcoal">
      {started && !failed ? (
        <video
          ref={ref}
          src={src}
          controls
          autoPlay
          playsInline
          className="size-full object-cover"
          aria-label={title}
          onError={() => setFailed(true)}
        />
      ) : (
        <>
          <Image
            src={poster.src}
            alt={poster.alt}
            fill
            sizes="(min-width: 1200px) 1136px, 92vw"
            className="object-cover"
          />
          <div aria-hidden className="absolute inset-0 bg-charcoal/30" />
          {failed ? (
            <p
              role="status"
              className="absolute inset-x-6 bottom-6 rounded-2xl bg-white/95 p-4 text-base text-charcoal"
            >
              The sample class is being refreshed. Please check back soon, or join a live class
              today.
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="group absolute inset-0 grid place-items-center"
            >
              <span className="grid size-24 place-items-center rounded-full bg-white/95 text-terracotta-deep shadow-xl transition-transform duration-500 ease-[var(--ease-calm)] group-hover:scale-110">
                <Play aria-hidden className="ml-1 size-9" />
              </span>
              <span className="sr-only">Play: {title}</span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
