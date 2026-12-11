import type { ReactNode } from "react";
import type { ImageAsset } from "@/types";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { RevealImage } from "@/components/motion/RevealImage";
import { Reveal } from "@/components/motion/Reveal";
import { Breadcrumbs } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  image?: ImageAsset;
  crumbs?: { name: string; path: string }[];
  children?: ReactNode;
}

/** Inner-page header with the page's single H1, optional image and breadcrumbs. */
export function PageHero({ eyebrow, title, intro, image, crumbs = [], children }: PageHeroProps) {
  return (
    <section aria-labelledby="page-title" className="grain bg-sand pt-32 md:pt-40">
      <Container className="pb-12 md:pb-16">
        <Breadcrumbs crumbs={crumbs} />
        <Reveal>
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1
            id="page-title"
            className="max-w-4xl text-[3.25rem] font-medium leading-[1.02] md:text-7xl lg:text-[4.75rem]"
          >
            {title}
          </h1>
          {intro && <p className="measure mt-6 text-lg text-charcoal/85 md:text-xl">{intro}</p>}
          {children}
        </Reveal>
      </Container>
      {image ? (
        <Container className="pb-4">
          <RevealImage
            image={image}
            priority
            sizes="(min-width: 1200px) 1136px, 92vw"
            className="aspect-[16/9] rounded-[var(--radius-image)] md:aspect-[21/9]"
            from={{ x: 6, y: 10, radius: 48 }}
          />
        </Container>
      ) : (
        <div className="text-sand-50">
          <Divider />
        </div>
      )}
    </section>
  );
}
