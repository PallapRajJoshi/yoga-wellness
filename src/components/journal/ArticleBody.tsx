import type { Post } from "@/types";
import { HealthNote } from "@/components/shared/HealthNote";

export { TableOfContents } from "./TableOfContents";

export function ArticleBody({ post }: { post: Post }) {
  return (
    <div className="prose-calm measure text-lg leading-[1.75]">
      <p className="text-xl leading-relaxed text-charcoal">{post.intro}</p>
      {post.sections.map((s) => (
        <section key={s.id} aria-labelledby={s.id}>
          <h2 id={s.id}>{s.heading}</h2>
          {s.paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </section>
      ))}
      {post.healthNote && <HealthNote className="not-prose mt-10" />}
    </div>
  );
}
