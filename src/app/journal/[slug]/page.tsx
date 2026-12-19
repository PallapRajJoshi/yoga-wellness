import Image from "next/image";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/data/posts";
import { getTeacher } from "@/data/teachers";
import { formatDate, readingTime } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { blogPostingSchema, breadcrumbSchema } from "@/lib/schema";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ArticleBody, TableOfContents } from "@/components/journal/ArticleBody";
import { PostCard } from "@/components/journal/PostCard";
import { TryThisClass } from "@/components/journal/TryThisClass";
import { ReadingProgress } from "@/components/journal/ReadingProgress";
import { postText } from "@/components/journal/postText";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import Link from "next/link";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  const title = `${p.title} | Wellness with Jayanti`;
  return pageMetadata({
    title: title.length <= 60 ? title : p.title,
    description: p.excerpt,
    path: `/journal/${p.slug}`,
    image: p.image.src,
    type: "article",
  });
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const author = getTeacher(post.authorSlug);
  const related = [
    ...posts.filter((p) => p.slug !== post.slug && p.category === post.category),
    ...posts.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ].slice(0, 3);
  const crumbs = [
    { name: "Journal", path: "/journal" },
    { name: post.title, path: `/journal/${post.slug}` },
  ];

  return (
    <>
      <ReadingProgress />
      <JsonLd data={[blogPostingSchema(post, author), breadcrumbSchema(crumbs)]} />
      <article aria-labelledby="page-title">
        <header className="grain bg-sand pb-12 pt-32 md:pt-40">
          <Container>
            <Reveal className="mx-auto max-w-3xl text-center">
              <Link href="/journal" className="eyebrow hover:underline">
                {post.category}
              </Link>
              <h1 id="page-title" className="mt-4 text-[3rem] leading-[1.04] md:text-[4.25rem]">
                {post.title}
              </h1>
              <p className="mt-5 text-base text-charcoal/80">
                <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
                {readingTime(postText(post))} min read
              </p>
            </Reveal>
            <div className="relative mx-auto mt-10 aspect-[16/9] max-w-5xl overflow-hidden rounded-[var(--radius-image)]">
              <Image
                src={post.image.src}
                alt={post.image.alt}
                fill
                priority
                sizes="(min-width: 1024px) 1024px, 92vw"
                className="object-cover"
              />
            </div>
          </Container>
        </header>

        <div className="bg-sand-50 py-16 md:py-24">
          <Container className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
            <div className="min-w-0">
              {author && (
                <div className="mb-10 flex items-center gap-4 rounded-[var(--radius-card)] bg-white p-5">
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-full">
                    <Image
                      src={author.image.src}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="text-base">
                    <p>
                      Written by{" "}
                      <Link
                        href={`/teachers/${author.slug}`}
                        className="font-semibold text-sage-deep underline underline-offset-4"
                      >
                        {author.name}
                      </Link>
                    </p>
                    <p className="text-charcoal/80">
                      {author.role}
                      {author.yearsTeaching ? ` · ${author.yearsTeaching} years teaching` : ""}
                    </p>
                  </div>
                </div>
              )}
              <ArticleBody post={post} />
            </div>
            <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
              <TableOfContents post={post} />
              <TryThisClass classSlug={post.tryClassSlug} />
            </div>
          </Container>
        </div>
      </article>

      <Section tone="white" labelledBy="related-heading">
        <SectionHeading id="related-heading" eyebrow="Keep reading" title="Related notes" />
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <li key={p.slug}>
              <PostCard post={p} />
            </li>
          ))}
        </ul>
      </Section>

      <CTABand
        title="Practise with us"
        text="Join a live class this week, online or in Gurugram."
        primary={{ label: "Book a class", href: "/classes" }}
      />
    </>
  );
}
