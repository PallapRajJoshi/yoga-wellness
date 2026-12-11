import { homeCopy } from "@/data/site";
import { teachers } from "@/data/teachers";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { TeacherCarousel } from "@/components/teachers/TeacherCarousel";

/** "Meet our teachers": a swipeable, snap-scrolling row of all teachers. */
export function TeacherStrip() {
  const { eyebrow, title, text } = homeCopy.teachers;
  return (
    <Section tone="white" labelledBy="teachers-heading" className="overflow-hidden">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          id="teachers-heading"
          eyebrow={eyebrow}
          title={title}
          text={text}
          className="mb-0"
        />
        <Button href="/teachers" variant="secondary" className="shrink-0">
          See all teachers
        </Button>
      </div>
      <Reveal className="mt-8">
        <TeacherCarousel teachers={teachers.slice(0, 8)} label="Our teachers" />
      </Reveal>
    </Section>
  );
}
