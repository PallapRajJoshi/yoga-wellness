import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/types";
import { formatDate, readingTime } from "@/lib/format";
import { postText } from "./postText";

export function PostCard({
  post,
  headingLevel = "h3",
}: {
  post: Post;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-image)] bg-sage-100">
        <Image
          src={post.image.src}
          alt={post.image.alt}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 92vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.04]"
        />
      </div>
      <p className="eyebrow mt-5">{post.category}</p>
      <Heading className="mt-2 text-[1.75rem] leading-tight md:text-3xl">
        <Link
          href={`/journal/${post.slug}`}
          className="after:absolute after:inset-0 group-hover:text-sage-deep"
        >
          {post.title}
        </Link>
      </Heading>
      <p className="mt-2 text-base text-charcoal/85">{post.excerpt}</p>
      <p className="mt-3 text-sm text-charcoal/75">
        <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingTime(postText(post))}{" "}
        min read
      </p>
    </article>
  );
}
