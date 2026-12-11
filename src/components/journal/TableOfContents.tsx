"use client";

import { useEffect, useState } from "react";
import type { Post } from "@/types";
import { cn } from "@/lib/utils";

/** Table of contents that highlights the section currently being read. */
export function TableOfContents({ post }: { post: Post }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const headings = post.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [post.sections]);

  return (
    <nav aria-labelledby="toc-heading" className="rounded-[var(--radius-card)] bg-white p-6">
      <h2
        id="toc-heading"
        className="font-sans text-sm font-semibold uppercase tracking-[0.2em] text-sage-deep"
      >
        In this article
      </h2>
      <ol className="mt-3 space-y-1 border-l border-charcoal/10 text-base">
        {post.sections.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "-ml-px inline-flex min-h-10 items-center border-l-2 pl-4 transition-colors duration-300 hover:text-sage-deep",
                  isActive
                    ? "border-terracotta font-medium text-charcoal"
                    : "border-transparent text-charcoal/75",
                )}
              >
                {s.heading}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
