/** VIEW: a single post. */
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { HealthNote } from "@/components/shared/HealthNote";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { formatDate, readingTime } from "@/lib/format";
import { pillarLabel, plainText, postDate } from "@/models/blogContent";
import type { BlogPost } from "@/models/blogModel";

/** Pillars where the site's "check with a professional" note belongs. */
const WITH_HEALTH_NOTE = ["nutrition", "senior-wellness"];

export function BlogPostView({ post }: { post: BlogPost }) {
  const date = postDate(post.created_at);

  return (
    <article data-blog-post aria-labelledby="page-title">
      <header className="grain bg-sand pb-12 pt-32 md:pt-40">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Badge tone="leaf">{pillarLabel(post.pillar)}</Badge>
            <h1 id="page-title" className="mt-4 text-[3rem] leading-[1.04] md:text-[4.25rem]">
              {post.title}
            </h1>
            <p className="mt-5 text-base text-charcoal/80">
              <time dateTime={date}>{formatDate(date)}</time> ·{" "}
              {readingTime(plainText(post.content))} min read
            </p>
          </div>
          {post.cover_image_url && (
            <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-[var(--radius-image)] bg-sage-100">
              <Image
                src={post.cover_image_url}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 92vw"
                className="object-cover"
              />
            </div>
          )}
        </Container>
      </header>

      <div className="bg-sand-50 py-16 md:py-24">
        <Container className="max-w-3xl">
          {/* The HTML was cleaned by cleanHtml() in the model. */}
          <div
            className="prose-calm text-lg leading-[1.75] [overflow-wrap:anywhere]"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
          {WITH_HEALTH_NOTE.includes(post.pillar) && <HealthNote className="mt-10" />}
          <Link
            href="/blog"
            className="mt-12 inline-flex min-h-11 items-center gap-2 font-semibold text-sage-deep hover:underline"
          >
            <ArrowLeft aria-hidden className="size-5" />
            Back to the blog
          </Link>
        </Container>
      </div>
    </article>
  );
}
