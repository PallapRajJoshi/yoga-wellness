import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/nutrition", priority: 0.95, changeFrequency: "monthly" },
  { path: "/yoga", priority: 0.9, changeFrequency: "weekly" },
  { path: "/seniors", priority: 0.9, changeFrequency: "monthly" },
  { path: "/mind", priority: 0.8, changeFrequency: "monthly" },
  { path: "/experiences", priority: 0.8, changeFrequency: "weekly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: new URL(r.path, site.url).toString(),
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
