"use client";

import { useState } from "react";
import type { PostCategory } from "@/types";
import { posts, topicHubs } from "@/data/posts";
import { cn } from "@/lib/utils";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PostCard } from "./PostCard";
import { TopicHubs } from "./TopicHubs";

export function JournalBrowser() {
  const [category, setCategory] = useState<PostCategory | "all">("all");
  const shown = category === "all" ? posts : posts.filter((p) => p.category === category);
  const filters: (PostCategory | "all")[] = ["all", ...topicHubs.map((t) => t.category)];

  return (
    <div>
      <h2 id="topics-heading" className="mb-6 text-4xl">
        Topic hubs
      </h2>
      <TopicHubs active={category} onSelect={setCategory} />
      <div
        className="mt-14 flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter posts by category"
      >
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={category === f}
            onClick={() => setCategory(f)}
            className={cn(
              "min-h-11 rounded-full px-5 text-base font-medium transition-colors",
              category === f ? "bg-charcoal text-white" : "bg-white hover:bg-sage-100",
            )}
          >
            {f === "all" ? "All posts" : f}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {shown.length} posts shown
      </p>
      <Stagger
        key={category}
        as="ul"
        className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
      >
        {shown.map((p) => (
          <StaggerItem as="li" key={p.slug}>
            <PostCard post={p} headingLevel="h3" />
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
