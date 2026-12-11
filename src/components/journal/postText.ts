import type { Post } from "@/types";

/** Plain text of a post, used for reading time. */
export const postText = (post: Post) =>
  [post.intro, ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs])].join(" ");
