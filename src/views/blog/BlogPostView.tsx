/** VIEW: a single post. */
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Flower2, MessageCircleHeart, Salad } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { HealthNote } from "@/components/shared/HealthNote";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { jayanti } from "@/data/jayanti";
import { site } from "@/data/site";
import { formatDate, readingTime } from "@/lib/format";
import {
  addHeadingIds,
  pillarLabel,
  plainText,
  postDate,
  styleQuotes,
  type PostHeading,
} from "@/models/blogContent";
import type { BlogCardData, BlogPost } from "@/models/blogModel";
import { BlogCard } from "./BlogCard";
import { FadeInBlocks, PostCover, PostShell } from "./PostEffects";
import { SharePost } from "./SharePost";

/** Reading column: about 680px of text once the side padding is taken off. */
const COLUMN = "mx-auto w-full max-w-[46.5rem] px-5 sm:px-8";

/** Always useful, even before there are other posts to suggest. */
const NEXT_STEPS = [
  {
    href: "/classes",
    icon: Flower2,
    title: "Yoga classes",
    text: "Gentle, beginner-friendly practice, online or in person.",
  },
  {
    href: "/nutrition",
    icon: Salad,
    title: "Diet and nutrition",
    text: "Simple, realistic plans built around the food you enjoy.",
  },
  {
    href: "/consultation",
    icon: MessageCircleHeart,
    title: "Free consultation",
    text: "Talk to Jayanti about your goals before you choose.",
  },
];

function Contents({ headings }: { headings: PostHeading[] }) {
  return (
    <nav aria-label="In this post" className="rounded-[var(--radius-card)] bg-sand p-5">
      <p className="font-display text-2xl">In this post</p>
      <ul className="mt-2">
        {headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? "pl-4" : ""}>
            <a
              href={`#${heading.id}`}
              className="flex min-h-9 items-center py-1 text-base leading-snug text-charcoal/85 hover:text-sage-deep hover:underline"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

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
  const { html, headings } = addHeadingIds(styleQuotes(post.content));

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
            {post.excerpt && (
              <p className="mt-6 font-display text-2xl italic leading-snug text-sage-deep md:text-[1.75rem]">
                {post.excerpt}
              </p>
            )}
            <div className="mt-6 flex items-center gap-3">
              <span className="relative size-12 shrink-0 overflow-hidden rounded-full bg-sage-100">
                <Image
                  src={jayanti.photo.src}
                  alt=""
                  fill
                  sizes="110px"
                  className="origin-[50%_14%] scale-[2] object-cover object-[50%_22%]"
                />
              </span>
              <p className="text-base leading-snug">
                <span className="block font-semibold">By {jayanti.name}</span>
                <span className="block text-charcoal/75">{jayanti.role}</span>
              </p>
            </div>
          </div>
        </header>

        <div className="relative bg-sand-50 py-12 md:py-20">
          {headings.length > 1 && (
            // Wide screens: a list that stays beside the text while reading.
            <div className="pointer-events-none absolute inset-y-20 left-6 hidden w-52 min-[1280px]:block 2xl:left-[calc(50%-39rem)] 2xl:w-60">
              <div className="pointer-events-auto sticky top-28">
                <Contents headings={headings} />
              </div>
            </div>
          )}
          <div className={COLUMN}>
            {headings.length > 1 && (
              <div className="mb-10 min-[1280px]:hidden">
                <Contents headings={headings} />
              </div>
            )}
            <FadeInBlocks>
              {/* The HTML was cleaned by cleanHtml() in the model. */}
              <div
                data-post-body
                className="prose-calm prose-post text-lg leading-[1.75] [overflow-wrap:anywhere] md:text-[1.1875rem]"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            </FadeInBlocks>
            {post.key_takeaway && (
              <aside className="mt-12 rounded-[var(--radius-card)] border border-sage-100 bg-sand p-6">
                <p className="font-display text-2xl font-semibold text-sage-deep">Key takeaway</p>
                <p className="mt-1 whitespace-pre-line">{post.key_takeaway}</p>
              </aside>
            )}
            <div className="mt-12">
              <p className="mb-3 font-display text-2xl">Important</p>
              {post.important_note && (
                <p className="mb-3 whitespace-pre-line rounded-2xl border-l-4 border-sage-deep bg-white p-4">
                  {post.important_note}
                </p>
              )}
              <HealthNote />
            </div>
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

      <section data-related aria-labelledby="related-title" className="bg-sand py-14 md:py-20">
        <Container>
          <Reveal>
            <h2 id="related-title" className="text-4xl md:text-5xl">
              {related.length > 0 ? "More from the blog" : "Keep exploring"}
            </h2>
            {related.length > 0 && (
              // A swipeable row on phones, three columns from tablet up.
              <ul className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
                {related.map((card) => (
                  <li key={card.slug} className="w-[80%] shrink-0 snap-start md:w-auto">
                    <BlogCard post={card} titleAs="h3" />
                  </li>
                ))}
              </ul>
            )}
            <ul className="mt-8 grid gap-4 md:grid-cols-3 md:gap-8">
              {NEXT_STEPS.map(({ href, icon: Icon, title, text }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex h-full flex-col rounded-[var(--radius-card)] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_20px_40px_-24px_rgb(46_46_46/0.45)]"
                  >
                    <span className="grid size-12 place-items-center rounded-full bg-sage-100 text-sage-deep">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <span className="mt-4 font-display text-2xl">{title}</span>
                    <span className="mt-1 text-base text-charcoal/80">{text}</span>
                    <ArrowRight
                      aria-hidden
                      className="mt-4 size-5 text-sage-deep transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
