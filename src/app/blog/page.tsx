/** Route /blog: all published posts, filterable by pillar. */
import { CTABand } from "@/components/shared/CTABand";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { Section } from "@/components/ui/Section";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { getPublishedPosts, toCard } from "@/models/blogModel";
import { BlogListView } from "@/views/blog/BlogListView";

/** New posts appear within a minute without a redeploy (and at once when saved in the admin). */
export const revalidate = 60;

export const metadata = pageMetadata({
  title: "Blog: Yoga, Nutrition & Healthy Ageing | Jayanti",
  description:
    "Short, practical writing from Jayanti on yoga, nutrition, meditation, senior wellness and community.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getPublishedPosts();
  const crumbs = [{ name: "Blog", path: "/blog" }];

  return (
    <>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        eyebrow="Blog"
        title="Notes on yoga, food and ageing well"
        intro="Short, practical writing from Jayanti on yoga, nutrition, meditation, senior wellness and our community."
        crumbs={crumbs}
      />
      <Section tone="sand-50">
        <BlogListView posts={posts.map(toCard)} />
      </Section>
      <CTABand
        title="Practise with us"
        text="Talk to Jayanti about your goals before choosing a program."
        primary={{ label: "Free consultation", href: "/consultation" }}
      />
    </>
  );
}
