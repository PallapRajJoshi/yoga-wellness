import { Film } from "lucide-react";
import { reels, reelsSection as copy } from "@/data/reels";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ReelsStrip } from "./ReelsStrip";

/** Home page "Watch" section: short vertical clips on a deep sage canvas. */
export function ReelsSection() {
  return (
    <Section
      id="watch"
      tone="sage"
      labelledBy="watch-heading"
      className="scroll-mt-20 overflow-x-clip bg-sage-deep text-white"
    >
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
          <Film aria-hidden className="size-4" />
          {copy.eyebrow}
        </p>
        <h2 id="watch-heading" className="mt-6 text-4xl md:text-5xl lg:text-[3.5rem]">
          {copy.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/85 md:text-xl">{copy.text}</p>
      </Reveal>

      <div className="mt-12 md:mt-20">
        <ReelsStrip reels={reels} />
      </div>

      <Reveal className="mt-14 flex flex-wrap justify-center gap-4 md:mt-20">
        <Button
          href={copy.book.href}
          className="bg-white text-charcoal shadow-none hover:bg-sand-50 hover:text-charcoal"
        >
          {copy.book.label}
        </Button>
        <Button href={copy.follow.href} variant="light">
          {copy.follow.label}
        </Button>
      </Reveal>
    </Section>
  );
}
