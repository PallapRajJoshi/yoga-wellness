"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, X } from "lucide-react";
import type { FAQGroup } from "@/types";
import { Accordion } from "@/components/ui/Accordion";
import { fieldClasses } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

/** Grouped FAQs with a live search box. */
export function FAQSearch({ groups }: { groups: FAQGroup[] }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = groups
    .map((g) => ({
      ...g,
      items: q
        ? g.items.filter((i) => `${i.question} ${i.answer}`.toLowerCase().includes(q))
        : g.items,
    }))
    .filter((g) => g.items.length > 0);
  const count = filtered.reduce((n, g) => n + g.items.length, 0);

  return (
    <div>
      <div className="mx-auto max-w-2xl">
        <label htmlFor="faq-search" className="text-base font-medium">
          Search questions
        </label>
        <div className="relative mt-2">
          <Search
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-charcoal/60"
          />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try “time zone” or “pregnant”"
            className={cn(fieldClasses, "pl-12 pr-12")}
            aria-describedby="faq-count"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-1 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full hover:bg-sage-100"
            >
              <X aria-hidden className="size-4" />
              <span className="sr-only">Clear search</span>
            </button>
          )}
        </div>
        <p id="faq-count" role="status" className="mt-3 text-sm text-charcoal/80">
          {q
            ? `${count} ${count === 1 ? "question matches" : "questions match"} “${query.trim()}”.`
            : `${count} questions in ${groups.length} topics.`}
        </p>
      </div>

      <div className="mt-14 flex flex-col gap-16">
        {filtered.map((g) => (
          <section
            key={g.id}
            aria-labelledby={g.id}
            className="grid gap-6 lg:grid-cols-[1fr_2fr] lg:gap-16"
          >
            <h2 id={g.id} className="scroll-mt-28 text-4xl md:text-5xl">
              {g.title}
            </h2>
            <Accordion items={g.items} />
          </section>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-lg">
            No questions match yet. Try another word, or{" "}
            <Link href="/contact" className="text-sage-deep underline underline-offset-4">
              ask us directly
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
