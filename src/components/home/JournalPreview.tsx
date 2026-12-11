import { homeCopy } from "@/data/site";
import { posts } from "@/data/posts";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PostCard } from "@/components/journal/PostCard";

export function JournalPreview() {
  const { eyebrow, title } = homeCopy.journal;
  return (
    <Section tone="white" labelledBy="journal-heading">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading id="journal-heading" eyebrow={eyebrow} title={title} className="mb-0" />
        <Button href="/journal" variant="secondary" className="shrink-0">
          Read the journal
        </Button>
      </div>
      <Stagger as="ul" className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {posts.slice(0, 3).map((p) => (
          <StaggerItem as="li" key={p.slug}>
            <PostCard post={p} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
