import Image from "next/image";
import { MessageCircleHeart, PlayCircle, Quote } from "lucide-react";
import { clientStories } from "@/data/clientStories";
import { jayantiHome } from "@/data/jayanti";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

/**
 * 05. Client transformations. Shows only real, consented stories from
 * data/clientStories.ts. While that list is empty, an honest placeholder is shown.
 */
export function ClientStories() {
  const copy = jayantiHome.stories;
  const stories = clientStories.filter((s) => s.consentOnFile);
  return (
    <Section id="stories" tone="sand-50" labelledBy="stories-heading" className="scroll-mt-20">
      <SectionHeading
        id="stories-heading"
        eyebrow={copy.eyebrow}
        title={copy.title}
        text={copy.text}
        align="center"
      />
      {stories.length === 0 ? (
        <div className="mx-auto flex max-w-2xl flex-col items-center rounded-[var(--radius-card)] border border-dashed border-charcoal/20 bg-white p-10 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-sage-100 text-sage-deep">
            <MessageCircleHeart aria-hidden className="size-6" />
          </span>
          <p className="mt-5 text-lg">{copy.empty}</p>
          <Button href="/consultation" className="mt-6">
            Book free consultation
          </Button>
        </div>
      ) : (
        <Stagger as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s) => (
            <StaggerItem as="li" key={`${s.name}-${s.context}`}>
              <figure className="flex h-full flex-col rounded-[var(--radius-card)] bg-white p-7">
                {s.beforeAfter && (
                  <div className="mb-5 grid grid-cols-2 gap-2">
                    {[
                      { img: s.beforeAfter.before, label: "Before" },
                      { img: s.beforeAfter.after, label: "After" },
                    ].map(({ img, label }) => (
                      <div
                        key={label}
                        className="relative aspect-square overflow-hidden rounded-2xl"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="200px"
                          className="object-cover"
                        />
                        <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
                <Quote aria-hidden className="size-7 text-terracotta" />
                <blockquote className="mt-3 flex-1 text-lg">{s.quote}</blockquote>
                {s.highlights && (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-full bg-sage-100 px-3 py-1 text-sm text-sage-deep"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
                <figcaption className="mt-5 flex items-center gap-3 border-t border-charcoal/10 pt-4">
                  {s.photo && (
                    <Image
                      src={s.photo.src}
                      alt={s.photo.alt}
                      width={44}
                      height={44}
                      className="size-11 rounded-full object-cover"
                    />
                  )}
                  <span>
                    <span className="block font-medium">{s.name}</span>
                    <span className="block text-sm text-charcoal/70">{s.context}</span>
                  </span>
                  {s.videoUrl && (
                    <a
                      href={s.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-terracotta-deep"
                    >
                      <PlayCircle aria-hidden className="size-5" /> Watch
                      <span className="sr-only">
                        {s.name}&apos;s video story (opens in a new tab)
                      </span>
                    </a>
                  )}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </Section>
  );
}
