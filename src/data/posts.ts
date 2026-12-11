import type { Post, PostCategory } from "@/types";
import { startHerePosts } from "./journal/startHere";
import { calmPosts } from "./journal/calm";
import { retreatPosts } from "./journal/retreats";
import { homePosts } from "./journal/home";

export const topicHubs: { category: PostCategory; description: string }[] = [
  { category: "Start here", description: "Simple first steps for brand-new students." },
  {
    category: "Calm and breath",
    description: "Breathwork, meditation and deep rest for everyday calm.",
  },
  { category: "Himalayan retreats", description: "What life on retreat in Nepal is really like." },
  { category: "Yoga at home", description: "Short, kind practices and routines for home." },
];

/** All journal posts, newest first. Post bodies live in data/journal/. */
export const posts: Post[] = [...startHerePosts, ...calmPosts, ...retreatPosts, ...homePosts].sort(
  (a, b) => b.date.localeCompare(a.date),
);

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const postsByAuthor = (teacherSlug: string) =>
  posts.filter((p) => p.authorSlug === teacherSlug);
export const postsForClass = (classSlug: string) =>
  posts.filter((p) => p.tryClassSlug === classSlug);
