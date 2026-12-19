/**
 * MODEL: the blog's plain rules (no database). Safe to use on the server and in the browser.
 */
import { site } from "@/data/site";

/** The values must match the "pillar" check in supabase/schema.sql. */
export const PILLARS = [
  { value: "yoga", label: "Yoga" },
  { value: "nutrition", label: "Nutrition" },
  { value: "meditation", label: "Meditation" },
  { value: "senior-wellness", label: "Senior wellness" },
  { value: "community", label: "Community" },
] as const;

export type Pillar = (typeof PILLARS)[number]["value"];

export const isPillar = (value: string): value is Pillar => PILLARS.some((p) => p.value === value);

export const pillarLabel = (value: Pillar) =>
  PILLARS.find((p) => p.value === value)?.label ?? value;

/** Cover picture limits (the Storage bucket enforces the same ones). */
export const COVER_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_COVER_BYTES = 4 * 1024 * 1024;

export function coverProblem(file: { type: string; size: number }) {
  if (!COVER_TYPES.includes(file.type)) return "Use a JPG, PNG or WebP picture.";
  if (file.size > MAX_COVER_BYTES) return "The picture must be smaller than 4 MB.";
  return null;
}

/** "Evening Breathing!" -> "evening-breathing" */
export const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");

/** The words of an HTML article without its tags, for summaries and reading time. */
export const plainText = (html: string) =>
  html
    .replace(/<\/(p|h2|h3|li|blockquote)>|<br\s*\/?>/g, " ")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** A quote that starts with one of these words becomes a green "takeaway" box. */
const CALLOUT_START =
  /^\s*<p>\s*(?:<strong>)?\s*(tip|key takeaway|takeaway|remember|note)\s*:\s*(?:<\/strong>)?\s*/i;
/** A one-paragraph quote no longer than this is shown large, as a pull-quote. */
const PULL_QUOTE_MAX = 160;

/**
 * Marks each quote in cleaned article HTML with how it should look. Writers only ever
 * use the editor's "Quote" button; the rest is decided from the words.
 */
export const styleQuotes = (html: string) =>
  html.replace(/<blockquote>([\s\S]*?)<\/blockquote>/g, (quote, inner: string) => {
    const start = inner.match(CALLOUT_START);
    if (start) {
      const label = start[1].charAt(0).toUpperCase() + start[1].slice(1).toLowerCase();
      // The label sits on its own line, so what follows starts with a capital.
      const rest = inner.slice(start[0].length);
      const text = rest.charAt(0).toUpperCase() + rest.slice(1);
      return `<blockquote class="callout"><p><strong class="callout-label">${label}</strong>${text}</blockquote>`;
    }
    const oneLine = inner.match(/<p>/g)?.length === 1 && plainText(inner).length <= PULL_QUOTE_MAX;
    return oneLine ? `<blockquote class="pull-quote">${inner}</blockquote>` : quote;
  });

export interface PostHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

/** Gives each heading an address, and lists them for the "In this post" box. */
export function addHeadingIds(html: string) {
  const headings: PostHeading[] = [];
  const marked = html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_, level: string, inner: string) => {
    const text = plainText(inner);
    const id = `section-${headings.length + 1}-${slugify(text)}`;
    headings.push({ id, text, level: Number(level) as 2 | 3 });
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
  return { html: marked, headings };
}

/** A summary made from the article, for when the summary box is left empty. */
export function makeExcerpt(html: string) {
  const text = plainText(html);
  if (text.length <= 160) return text;
  const cut = text.slice(0, 157);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 0 ? cut.lastIndexOf(" ") : cut.length)}...`;
}

/** A database timestamp as the calendar date in India: "YYYY-MM-DD". */
export const postDate = (timestamp: string) =>
  new Date(timestamp).toLocaleDateString("en-CA", { timeZone: site.timeZone });
