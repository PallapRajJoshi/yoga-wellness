import { Apple, Check, Flower2, HeartHandshake } from "lucide-react";
import { jayanti, jayantiHome, jayantiPhotos } from "@/data/jayanti";
import type { EditableItem } from "@/types";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { EditableParagraphs } from "./EditableList";
import { JayantiPhotoStack } from "./JayantiPhotoStack";

const approachIcons = [Flower2, Apple, HeartHandshake];

/** A short wrapped list of chips. Placeholder items are never shown here. */
function Highlights({ title, items }: { title: string; items: EditableItem[] }) {
  const real = items.filter((i) => !i.placeholder);
  if (real.length === 0) return null;
  return (
    <div>
      <h3 className="text-2xl">{title}</h3>
      <ul className="mt-3 flex flex-wrap gap-2.5">
        {real.map((item) => (
          <li
            key={item.text}
            className="flex items-start gap-2 rounded-2xl bg-white px-4 py-2.5 text-base leading-snug text-charcoal ring-1 ring-sage-deep/10"
          >
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-sage-deep" />
            {item.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 02. Meet Jayanti: introduction, story, credentials, experience, philosophy and approach. */
export function MeetJayanti() {
  return (
    <Section
      id="meet-jayanti"
      tone="sand"
      labelledBy="meet-heading"
      className="scroll-mt-20 overflow-x-clip"
    >
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <JayantiPhotoStack main={jayantiPhotos.lakeTwist} accent={jayantiPhotos.meditation} />
          <blockquote className="mt-6 border-l-2 border-leaf pl-5 font-display text-2xl italic leading-snug">
            “{jayanti.philosophy}”
          </blockquote>
        </Reveal>
        <div>
          <SectionHeading id="meet-heading" {...jayantiHome.meet} className="mb-6 md:mb-8" />
          <p className="text-xl text-charcoal">{jayanti.intro}</p>
          <EditableParagraphs items={jayanti.story} />

          <div className="mt-10 space-y-7">
            <Highlights title="Qualifications" items={jayanti.qualifications} />
            <Highlights title="Experience and recognition" items={jayanti.experience} />
            <Button href="#credentials" variant="secondary">
              See the certificates
            </Button>
          </div>
        </div>
      </div>

      {/* Full-width row: three cards need real room, not a 420px column. */}
      <div className="mt-16 lg:mt-20">
        <div className="flex items-center gap-5">
          <h3 className="text-3xl md:text-4xl">My approach</h3>
          <span aria-hidden className="h-px flex-1 bg-sage-deep/15" />
        </div>
        <Stagger as="ul" className="mt-8 grid gap-5 md:grid-cols-3 md:gap-6">
          {jayanti.approach.map((a, i) => {
            const Icon = approachIcons[i % approachIcons.length];
            return (
              <StaggerItem as="li" key={a.title}>
                <div className="group relative h-full overflow-hidden rounded-[var(--radius-card)] bg-white p-7 shadow-sm ring-1 ring-sage-deep/10 transition-all duration-500 ease-[var(--ease-calm)] hover:-translate-y-1 hover:shadow-md md:p-8">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute right-6 top-4 font-display text-6xl leading-none text-sage-deep/10"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-14 place-items-center rounded-full bg-sage-100 text-sage-deep transition-colors duration-500 group-hover:bg-sage-deep group-hover:text-white">
                    <Icon aria-hidden className="size-6" />
                  </span>
                  <h4 className="mt-6 text-2xl md:text-3xl">{a.title}</h4>
                  <p className="mt-3 text-base leading-relaxed text-charcoal/85 md:text-lg">
                    {a.text}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </Section>
  );
}
