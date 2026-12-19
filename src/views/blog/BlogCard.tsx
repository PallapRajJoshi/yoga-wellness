/** VIEW: one post on the /blog page. Same card style as the Journal. */
import Image from "next/image";
import Link from "next/link";
import { Flower2 } from "lucide-react";
import { formatDate } from "@/lib/format";
import { pillarLabel } from "@/models/blogContent";
import type { BlogCardData } from "@/models/blogModel";

export function BlogCard({
  post,
  titleAs: Title = "h2",
}: {
  post: BlogCardData;
  /** Use "h3" where the cards sit under their own section heading. */
  titleAs?: "h2" | "h3";
}) {
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-image)] bg-sage-100">
        {post.cover ? (
          <Image
            src={post.cover}
            alt=""
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.04]"
          />
        ) : (
          <span className="grid h-full place-items-center">
            <Flower2 aria-hidden className="size-12 text-leaf" />
          </span>
        )}
      </div>
      <p className="eyebrow mt-5">{pillarLabel(post.pillar)}</p>
      <Title className="mt-2 text-[1.75rem] leading-tight md:text-3xl">
        <Link
          href={`/blog/${post.slug}`}
          className="after:absolute after:inset-0 group-hover:text-sage-deep"
        >
          {post.title}
        </Link>
      </Title>
      <p className="mt-2 text-base text-charcoal/85">{post.excerpt}</p>
      <p className="mt-3 text-sm text-charcoal/75">
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} min read
      </p>
    </article>
  );
}
