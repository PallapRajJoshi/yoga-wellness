/** Route /blog/<slug>: one post. */
import { notFound } from "next/navigation";
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { site } from "@/data/site";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { getPublishedPost, getPublishedPosts, getRelatedPosts } from "@/models/blogModel";
import { BlogPostView } from "@/views/blog/BlogPostView";

export const revalidate = 60;

/** Posts published at build time are prepared in advance; later ones on their first visit. */
export async function generateStaticParams() {
  return (await getPublishedPosts()).map((post) => ({ slug: post.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params) {
  const post = await getPublishedPost((await params).slug);
  if (!post) return {};
  const title = `${post.title} | ${site.name}`;
  return pageMetadata({
    title: title.length <= 60 ? title : post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.cover_image_url ?? undefined,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Params) {
  const post = await getPublishedPost((await params).slug);
  if (!post) notFound();

  const related = await getRelatedPosts(post.pillar, post.slug);

  const crumbs = [
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <BlogPostView post={post} related={related} />
      <CTABand
        title="Practise with us"
        text="Talk to Jayanti about your goals before choosing a program."
        primary={{ label: "Free consultation", href: "/consultation" }}
      />
    </>
  );
}
