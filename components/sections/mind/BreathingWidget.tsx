"use client";

import { motion, useMotionValue } from "motion/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { mind } from "@/data/mind";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

type Status = "idle" | "running" | "paused" | "done";
const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2; // smooth in-out

/** Interactive 1-minute breathing exercise: 4s in / 6s out, six cycles. */
export function BreathingWidget() {
  const b = mind.breathing;
  const inMs = b.inhaleSeconds * 1000;
  const cycleMs = (b.inhaleSeconds + b.exhaleSeconds) * 1000;
  const totalMs = b.totalSeconds * 1000;

  const reduced = useReducedMotion();
  const [status, setStatus] = useState<Status>("idle");
  const [phase, setPhase] = useState<"inhale" | "exhale">("inhale");
  const [count, setCount] = useState(b.inhaleSeconds);
  const [remaining, setRemaining] = useState(b.totalSeconds);
  const scale = useMotionValue(0.6);
  const elapsed = useRef(0);
  const last = useRef<number | null>(null);

  useEffect(() => {
    if (status !== "running") {
      last.current = null;
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      if (last.current !== null) elapsed.current += now - last.current;
      last.current = now;
      const e = Math.min(elapsed.current, totalMs);
      const inCycle = e % cycleMs;
      const inhaling = inCycle < inMs;
      const p = inhaling ? inCycle / inMs : (inCycle - inMs) / (cycleMs - inMs);
      if (!reduced) scale.set(inhaling ? 0.6 + 0.4 * ease(p) : 1 - 0.4 * ease(p));
      setPhase(inhaling ? "inhale" : "exhale");
      setCount(Math.ceil(inhaling ? (inMs - inCycle) / 1000 : (cycleMs - inCycle) / 1000));
      setRemaining(Math.ceil((totalMs - e) / 1000));
      if (e >= totalMs) {
        setStatus("done");
        scale.set(0.6);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [status, reduced, cycleMs, inMs, totalMs, scale]);

  const start = () => {
    if (status === "done" || status === "idle") {
      elapsed.current = 0;
      setRemaining(b.totalSeconds);
    }
    setStatus("running");
  };
  const restart = () => {
    elapsed.current = 0;
    scale.set(0.6);
    setRemaining(b.totalSeconds);
    setPhase("inhale");
    setCount(b.inhaleSeconds);
    setStatus("running");
  };

  const label =
    status === "idle" ? b.phases.idle : status === "done" ? b.phases.done : phase === "inhale" ? b.phases.inhale : b.phases.exhale;
  const progress = 1 - remaining / b.totalSeconds;

  return (
    <section id="breathing-exercise" aria-labelledby="breath-title" className="py-20 md:py-28">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading id="breath-title" eyebrow={b.eyebrow} title={b.title} description={b.text} />
          {reduced && <p className="mt-6 rounded-2xl bg-sand-100 px-4 py-3 text-sm text-forest-600">{b.reducedNote}</p>}
        </div>

        <div className="rounded-5xl bg-sand-100 p-6 ring-1 ring-forest/5 sm:p-10">
          <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center">
            {/* Progress ring (SVG stroke, decorative) */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90" aria-hidden="true">
              <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="0.6" className="text-forest/10" />
              <motion.circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                strokeWidth="1.2"
                strokeLinecap="round"
                className="text-sage-500"
                stroke="currentColor"
                style={{ pathLength: progress }}
              />
            </svg>
            <motion.div
              aria-hidden="true"
              style={{ scale }}
              className="absolute inset-[10%] rounded-full bg-gradient-to-br from-sage-300 via-sage-200 to-gold-200 shadow-glow will-change-transform"
            />
            <div className="relative text-center">
              <p aria-live="polite" className="font-serif text-3xl text-forest md:text-4xl">{label}</p>
              {status === "running" || status === "paused" ? (
                <p aria-hidden="true" className="mt-2 font-serif text-6xl tabular-nums text-forest">{count}</p>
              ) : null}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-sm tabular-nums text-forest-600">
              {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, "0")} remaining
            </p>
            <div className="flex gap-3">
              {status === "running" ? (
                <button type="button" onClick={() => setStatus("paused")} className={btn}>
                  <Pause className="size-4" aria-hidden="true" /> {b.pause}
                </button>
              ) : status === "done" ? (
                <button type="button" onClick={restart} className={btn}>
                  <RotateCcw className="size-4" aria-hidden="true" /> {b.restart}
                </button>
              ) : (
                <button type="button" onClick={start} className={cn(btn, "bg-forest text-cream hover:bg-forest-700")}>
                  <Play className="size-4" aria-hidden="true" /> {status === "paused" ? b.resume : b.start}
                </button>
              )}
              {(status === "paused" || status === "running") && (
                <button type="button" onClick={restart} className={btn} aria-label="Restart exercise">
                  <RotateCcw className="size-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

const btn =
  "inline-flex min-h-12 items-center gap-2 rounded-full border border-forest/15 bg-cream-50 px-6 font-medium text-forest transition-colors hover:bg-sand-200";
