/** VIEW: a single post. */
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { HealthNote } from "@/components/shared/HealthNote";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { jayanti } from "@/data/jayanti";
import { site } from "@/data/site";
import { formatDate, readingTime } from "@/lib/format";
import { pillarLabel, plainText, postDate, styleQuotes, type Pillar } from "@/models/blogContent";
import type { BlogCardData, BlogPost } from "@/models/blogModel";
import { BlogCard } from "./BlogCard";
import { FadeInBlocks, PostCover, PostShell } from "./PostEffects";
import { SharePost } from "./SharePost";

/** Pillars where the site's "check with a professional" note belongs. */
const WITH_HEALTH_NOTE = ["nutrition", "senior-wellness"];

/** Reading column: about 680px of text once the side padding is taken off. */
const COLUMN = "mx-auto w-full max-w-[46.5rem] px-5 sm:px-8";

const relatedTitle = (pillar: Pillar) =>
  pillar === "community"
    ? "More from the community"
    : `More on ${pillarLabel(pillar).toLowerCase()}`;

/** Only what her certificates say (see data/jayanti.ts). */
function AuthorCard() {
  return (
    <aside
      aria-label="About the author"
      className="flex flex-col gap-5 rounded-[var(--radius-card)] bg-sand p-6 sm:flex-row sm:items-center sm:p-7"
    >
      <div className="relative size-24 shrink-0 overflow-hidden rounded-full bg-sage-100">
        <Image
          src={jayanti.photo.src}
          alt={jayanti.photo.alt}
          fill
          sizes="220px"
          // Zoomed in on her face; the full photo shows her whole seated pose.
          className="origin-[50%_14%] scale-[2] object-cover object-[50%_22%]"
        />
      </div>
      <div>
        <p className="font-display text-3xl leading-tight">{jayanti.name}</p>
        <p className="mt-1 text-base leading-relaxed text-charcoal/85">
          Yoga Wellness Instructor (Yoga Certification Board, Ministry of AYUSH scheme) with a
          300-hour Yoga Teacher Training Diploma.
        </p>
        <Link
          href="/#meet-jayanti"
          className="mt-1 inline-flex min-h-11 items-center text-base font-semibold text-sage-deep hover:underline"
        >
          Read my story
        </Link>
      </div>
    </aside>
  );
}

export function BlogPostView({ post, related }: { post: BlogPost; related: BlogCardData[] }) {
  const date = postDate(post.created_at);
  const words = post.title.split(/\s+/);

  return (
    <>
      <PostShell labelledBy="page-title">
        <header data-post-hero className="grain bg-sand">
          {post.cover_image_url && (
            <div className="pt-20">
              <PostCover src={post.cover_image_url} />
            </div>
          )}
          <div
            className={`${COLUMN} pb-10 md:pb-14 ${post.cover_image_url ? "pt-8 md:pt-12" : "pt-32 md:pt-40"}`}
          >
            <h1 id="page-title" className="text-[2.75rem] leading-[1.06] md:text-[4rem]">
              {words.map((word, index) => (
                <span key={`${word}-${index}`}>
                  <span
                    className="hero-word inline-block"
                    style={{ animationDelay: `${0.1 + Math.min(index, 12) * 0.08}s` }}
                  >
                    {word}
                  </span>{" "}
                </span>
              ))}
            </h1>
            <div
              className="hero-word mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-base text-charcoal/80"
              style={{ animationDelay: `${0.3 + Math.min(words.length, 12) * 0.08}s` }}
            >
              <Badge tone="leaf">{pillarLabel(post.pillar)}</Badge>
              <time dateTime={date}>{formatDate(date)}</time>
              <span>{readingTime(plainText(post.content))} min read</span>
            </div>
          </div>
        </header>

        <div className="bg-sand-50 py-12 md:py-20">
          <div className={COLUMN}>
            <FadeInBlocks>
              {/* The HTML was cleaned by cleanHtml() in the model. */}
              <div
                data-post-body
                className="prose-calm prose-post text-lg leading-[1.75] [overflow-wrap:anywhere] md:text-[1.1875rem]"
                dangerouslySetInnerHTML={{ __html: styleQuotes(post.content) }}
              />
            </FadeInBlocks>
            {WITH_HEALTH_NOTE.includes(post.pillar) && <HealthNote className="mt-10" />}
            <div className="mt-14 flex flex-col gap-10">
              <AuthorCard />
              <SharePost title={post.title} url={`${site.siteUrl}/blog/${post.slug}`} />
            </div>
            <Link
              href="/blog"
              className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-sage-deep hover:underline"
            >
              <ArrowLeft aria-hidden className="size-5" />
              Back to the blog
            </Link>
          </div>
        </div>
      </PostShell>

      {related.length > 0 && (
        <section data-related aria-labelledby="related-title" className="bg-sand py-14 md:py-20">
          <Container>
            <Reveal>
              <h2 id="related-title" className="text-4xl md:text-5xl">
                {relatedTitle(post.pillar)}
              </h2>
              {/* A swipeable row on phones, three columns from tablet up. */}
              <ul className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
                {related.map((card) => (
                  <li key={card.slug} className="w-[80%] shrink-0 snap-start md:w-auto">
                    <BlogCard post={card} titleAs="h3" />
                  </li>
                ))}
              </ul>
            </Reveal>
          </Container>
        </section>
      )}
    </>
  );
}
