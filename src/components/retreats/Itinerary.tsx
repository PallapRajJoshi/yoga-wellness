import type { ItineraryDay } from "@/types";
import { Reveal } from "@/components/motion/Reveal";

/** Day-by-day timeline that reveals as you scroll. */
export function Itinerary({ days }: { days: ItineraryDay[] }) {
  return (
    <ol className="relative border-l border-sage pl-8 md:pl-10">
      {days.map((d) => (
        <Reveal as="li" key={d.day} className="relative pb-10 last:pb-0">
          <span
            aria-hidden
            className="absolute -left-[calc(2rem+7px)] top-2 size-3.5 rounded-full border-2 border-sage bg-sand md:-left-[calc(2.5rem+7px)]"
          />
          <p className="eyebrow">Day {d.day}</p>
          <h3 className="mt-1 text-3xl">{d.title}</h3>
          <p className="measure mt-2 text-charcoal/85">{d.description}</p>
        </Reveal>
      ))}
    </ol>
  );
}
