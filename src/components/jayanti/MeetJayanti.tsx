import Image from "next/image";
import { Apple, Award, Briefcase, Flower2, HeartHandshake } from "lucide-react";
import { jayanti, jayantiHome } from "@/data/jayanti";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { EditableList, EditableParagraphs } from "./EditableList";

const approachIcons = [Flower2, Apple, HeartHandshake];

/** 02. Meet Jayanti: introduction, story, credentials, experience, philosophy and approach. */
export function MeetJayanti() {
  return (
    <Section id="meet-jayanti" tone="sand" labelledBy="meet-heading" className="scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-image)]">
            <Image
              src={jayanti.photo.src}
              alt={jayanti.photo.alt}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <blockquote className="mt-6 border-l-2 border-terracotta pl-5 font-display text-2xl italic leading-snug">
            “{jayanti.philosophy}”
          </blockquote>
        </Reveal>
        <div>
          <SectionHeading id="meet-heading" {...jayantiHome.meet} className="mb-6 md:mb-8" />
          <p className="text-xl text-charcoal">{jayanti.intro}</p>
          <EditableParagraphs items={jayanti.story} />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-[var(--radius-card)] bg-white p-6">
              <h3 className="flex items-center gap-3 text-2xl">
                <Award aria-hidden className="size-5 text-sage-deep" />
                Qualifications
              </h3>
              <EditableList items={jayanti.qualifications} className="mt-4" />
            </div>
            <div className="rounded-[var(--radius-card)] bg-white p-6">
              <h3 className="flex items-center gap-3 text-2xl">
                <Briefcase aria-hidden className="size-5 text-sage-deep" />
                Experience
              </h3>
              <EditableList items={jayanti.experience} className="mt-4" />
            </div>
          </div>

          <h3 className="mt-12 text-3xl">My approach</h3>
          <Stagger as="ul" className="mt-6 grid gap-4 sm:grid-cols-3">
            {jayanti.approach.map((a, i) => {
              const Icon = approachIcons[i % approachIcons.length];
              return (
                <StaggerItem as="li" key={a.title}>
                  <div className="group h-full rounded-[var(--radius-card)] bg-sand-50 p-6 transition-transform duration-500 ease-[var(--ease-calm)] hover:-translate-y-1">
                    <span className="grid size-12 place-items-center rounded-full bg-sage-100 text-sage-deep transition-colors duration-500 group-hover:bg-sage-deep group-hover:text-white">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <h4 className="mt-4 text-2xl">{a.title}</h4>
                    <p className="mt-2 text-base text-charcoal/85">{a.text}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
