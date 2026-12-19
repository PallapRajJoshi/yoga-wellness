"use client";

/** VIEW: the pillar filter and the grid of cards. */
import { useState } from "react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";
import { PILLARS, pillarLabel, type Pillar } from "@/models/blogContent";
import type { BlogCardData } from "@/models/blogModel";
import { BlogCard } from "./BlogCard";

export function BlogListView({ posts }: { posts: BlogCardData[] }) {
  const [pillar, setPillar] = useState<Pillar | "all">("all");
  const shown = pillar === "all" ? posts : posts.filter((p) => p.pillar === pillar);

  return (
    <div>
      <div role="group" aria-label="Filter posts by pillar" className="flex flex-wrap gap-2">
        {(["all", ...PILLARS.map((p) => p.value)] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={pillar === value}
            onClick={() => setPillar(value)}
            className={cn(
              "min-h-11 rounded-full px-5 text-base font-medium transition-colors",
              pillar === value ? "bg-sage-deep text-white" : "bg-white hover:bg-sage-100",
            )}
          >
            {value === "all" ? "All posts" : pillarLabel(value)}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} posts shown
      </p>
      {shown.length === 0 ? (
        <p className="mt-10 rounded-[var(--radius-card)] bg-white p-8 text-lg">
          {posts.length === 0
            ? "New articles are on their way. Please check back soon."
            : "Nothing under this pillar yet."}
        </p>
      ) : (
        <Stagger
          key={pillar}
          as="ul"
          className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {shown.map((post) => (
            <StaggerItem as="li" key={post.slug}>
              <BlogCard post={post} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </div>
  );
}
