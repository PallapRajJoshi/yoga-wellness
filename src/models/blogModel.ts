/** MODEL: the only file that touches the "blog_posts" table and the "blog-covers" bucket. */
import sanitizeHtml from "sanitize-html";
import {
  createPublicClient,
  createUserClient,
  isSupabaseConfigured,
  publicReadFailed,
} from "@/lib/supabase";
import { readingTime } from "@/lib/format";
import { plainText, postDate, type Pillar } from "./blogContent";

/** One row of the table. Column names match supabase/schema.sql. */
export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  key_takeaway: string;
  important_note: string;
  cover_image_url: string | null;
  pillar: Pillar;
  published: boolean;
  created_at: string;
  updated_at: string;
}

/** What the admin form saves: everything except the columns the database fills in. */
export type BlogPostInput = Omit<BlogPost, "id" | "created_at" | "updated_at">;

/** What a card on the /blog page needs. */
export interface BlogCardData {
  slug: string;
  title: string;
  excerpt: string;
  pillar: Pillar;
  cover: string | null;
  date: string;
  minutes: number;
}

export type SaveResult = "saved" | "duplicate-slug" | "failed";

const TABLE = "blog_posts";
const BUCKET = "blog-covers";
const DUPLICATE = "23505"; // Postgres: unique value already taken

/**
 * Keeps only the formatting the editor can produce. Article HTML is shown to visitors as-is,
 * so anything else (scripts, event handlers, frames) is removed.
 */
export const cleanHtml = (html: string) =>
  sanitizeHtml(html, {
    allowedTags: [
      "p",
      "br",
      "h2",
      "h3",
      "strong",
      "em",
      "u",
      "s",
      "ul",
      "ol",
      "li",
      "blockquote",
      "a",
      "hr",
    ],
    allowedAttributes: { a: ["href", "rel", "target"], ol: ["start"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowProtocolRelative: false,
    transformTags: {
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer" }),
    },
  });

export const toCard = (post: BlogPost): BlogCardData => ({
  slug: post.slug,
  title: post.title,
  excerpt: post.excerpt,
  pillar: post.pillar,
  cover: post.cover_image_url,
  date: postDate(post.created_at),
  minutes: readingTime(plainText(post.content)),
});

/* ---------- Public website ---------- */

/** Published posts, newest first. */
export async function getPublishedPosts(): Promise<BlogPost[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await createPublicClient()
    .from(TABLE)
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) {
    publicReadFailed("blog posts", error.message);
    return [];
  }
  return data as BlogPost[];
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await createPublicClient()
    .from(TABLE)
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();
  if (error) {
    publicReadFailed("a blog post", error.message);
    return null;
  }
  const post = data as BlogPost | null;
  return post && { ...post, content: cleanHtml(post.content) };
}

/** Up to three other published posts: the same pillar first, then the newest. */
export async function getRelatedPosts(pillar: Pillar, exceptSlug: string): Promise<BlogCardData[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await createPublicClient()
    .from(TABLE)
    .select("*")
    .eq("published", true)
    .neq("slug", exceptSlug)
    .order("created_at", { ascending: false })
    .limit(24);
  if (error) {
    publicReadFailed("related blog posts", error.message);
    return [];
  }
  const others = data as BlogPost[];
  const rank = (post: BlogPost) => (post.pillar === pillar ? 0 : 1);
  return [...others]
    .sort((x, y) => rank(x) - rank(y))
    .slice(0, 3)
    .map(toCard);
}

/* ---------- Admin (needs a logged-in admin) ---------- */

export async function listPosts(): Promise<BlogPost[]> {
  const db = await createUserClient();
  const { data, error } = await db
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data as BlogPost[];
}

export async function findPost(id: string): Promise<BlogPost | null> {
  const db = await createUserClient();
  const { data } = await db.from(TABLE).select("*").eq("id", id).maybeSingle();
  return data as BlogPost | null;
}

/**
 * A database that has not had the two newer columns added yet refuses them. While both
 * boxes are empty, save without them so writing posts keeps working.
 */
const MISSING_COLUMN = "PGRST204";
function olderShape(input: BlogPostInput) {
  const { key_takeaway, important_note, ...rest } = input;
  return key_takeaway || important_note ? null : rest;
}

export async function createPost(input: BlogPostInput): Promise<SaveResult> {
  const db = await createUserClient();
  let { error } = await db.from(TABLE).insert(input);
  const older = error?.code === MISSING_COLUMN ? olderShape(input) : null;
  if (older) ({ error } = await db.from(TABLE).insert(older));
  if (error) return error.code === DUPLICATE ? "duplicate-slug" : "failed";
  return "saved";
}

export async function updatePost(id: string, input: BlogPostInput): Promise<SaveResult> {
  const db = await createUserClient();
  const update = (values: Partial<BlogPostInput>) =>
    db.from(TABLE).update(values).eq("id", id).select("id");
  let { data, error } = await update(input);
  const older = error?.code === MISSING_COLUMN ? olderShape(input) : null;
  if (older) ({ data, error } = await update(older));
  if (error) return error.code === DUPLICATE ? "duplicate-slug" : "failed";
  // No row back means it was deleted meanwhile, or the database refused the change.
  return data && data.length > 0 ? "saved" : "failed";
}

export async function deletePost(id: string): Promise<boolean> {
  const post = await findPost(id);
  const db = await createUserClient();
  const { data, error } = await db.from(TABLE).delete().eq("id", id).select("id");
  const deleted = !error && data.length > 0;
  if (deleted && post?.cover_image_url) await removeCover(post.cover_image_url);
  return deleted;
}

/* ---------- Cover pictures (Supabase Storage) ---------- */

/** Stores the picture and returns its public address, or null if that did not work. */
export async function uploadCover(file: File): Promise<string | null> {
  const db = await createUserClient();
  const extension = file.type.split("/")[1].replace("jpeg", "jpg");
  const path = `${crypto.randomUUID()}.${extension}`;
  const { error } = await db.storage
    .from(BUCKET)
    .upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  if (error) {
    console.error("Cover upload failed:", error.message);
    return null;
  }
  return db.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

/** Deletes a picture from our bucket. Addresses from anywhere else are left alone. */
export async function removeCover(url: string) {
  const path = url.split(`/storage/v1/object/public/${BUCKET}/`)[1];
  if (!path) return;
  const db = await createUserClient();
  const { error } = await db.storage.from(BUCKET).remove([path]);
  if (error) console.error("Could not delete an old cover picture:", error.message);
}
