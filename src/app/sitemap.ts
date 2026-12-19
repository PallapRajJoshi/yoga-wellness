import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { classes } from "@/data/classes";
import { posts } from "@/data/posts";
import { getPublishedPosts } from "@/models/blogModel";
import { retreats } from "@/data/retreats";
import { teachers } from "@/data/teachers";
import { wellnessServices } from "@/data/wellness";
import { recipes } from "@/data/recipes";
import { healthPrograms } from "@/data/healthPrograms";

const staticRoutes = [
  "",
  "/classes",
  "/online-studio",
  "/retreats",
  "/wellness",
  "/nutrition",
  "/services",
  "/consultation",
  "/resources",
  "/wellness-plans",
  "/teachers",
  "/private-sessions",
  "/workshops",
  "/about",
  "/pricing",
  "/journal",
  "/blog",
  "/testimonials",
  "/contact",
  "/faq",
  "/free-7-day-plan",
  "/privacy",
  "/terms",
  "/cancellation-policy",
];

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await getPublishedPosts();
  const url = (path: string) => `${site.siteUrl}${path}`;
  const entry = (
    path: string,
    priority: number,
    changeFrequency: "weekly" | "monthly" | "yearly",
  ) => ({
    url: url(path),
    changeFrequency,
    priority,
  });
  return [
    ...staticRoutes.map((path) => entry(path || "/", path === "" ? 1 : 0.7, "weekly")),
    ...classes.map((c) => entry(`/classes/${c.slug}`, 0.7, "monthly")),
    ...healthPrograms.map((p) => entry(`/health-programs/${p.slug}`, 0.7, "monthly")),
    ...recipes.map((r) => entry(`/nutrition/recipes/${r.slug}`, 0.5, "monthly")),
    ...wellnessServices.map((s) => entry(`/wellness/${s.slug}`, 0.6, "monthly")),
    ...retreats.map((r) => entry(`/retreats/${r.slug}`, 0.8, "monthly")),
    ...teachers.map((t) => entry(`/teachers/${t.slug}`, 0.5, "monthly")),
    ...posts.map((p) => ({ ...entry(`/journal/${p.slug}`, 0.6, "yearly"), lastModified: p.date })),
    ...blogPosts.map((p) => ({
      ...entry(`/blog/${p.slug}`, 0.6, "monthly"),
      lastModified: p.updated_at,
    })),
  ];
}
