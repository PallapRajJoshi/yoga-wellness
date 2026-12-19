"use server";

/** CONTROLLER for blog posts: check the form, then ask the model to save or delete. */
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  coverProblem,
  isPillar,
  makeExcerpt,
  plainText,
  slugify,
  type Pillar,
} from "@/models/blogContent";
import {
  cleanHtml,
  createPost,
  deletePost,
  findPost,
  removeCover,
  updatePost,
  uploadCover,
} from "@/models/blogModel";
import { checkbox, requireAdmin, textField } from "./guards";

type Field =
  | "title"
  | "slug"
  | "pillar"
  | "excerpt"
  | "content"
  | "key_takeaway"
  | "important_note"
  | "cover"
  | "form";

export interface BlogFormState {
  errors: Partial<Record<Field, string>>;
}

/** Rebuild the public pages that list posts, so changes show straight away. */
function refreshPublicPages() {
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/sitemap.xml");
}

export async function saveBlogPostAction(
  _previous: BlogFormState,
  form: FormData,
): Promise<BlogFormState> {
  await requireAdmin();

  const id = textField(form, "id");
  const current = id ? await findPost(id) : null;
  if (id && !current) return { errors: { form: "This post no longer exists." } };

  const title = textField(form, "title");
  const slug = slugify(textField(form, "slug") || title);
  const pillar = textField(form, "pillar");
  const content = cleanHtml(textField(form, "content"));
  const excerpt = textField(form, "excerpt") || makeExcerpt(content);
  const keyTakeaway = textField(form, "key_takeaway");
  const importantNote = textField(form, "important_note");
  const published = checkbox(form, "published");
  const upload = form.get("cover");
  const newCover = upload instanceof File && upload.size > 0 ? upload : null;

  const errors: BlogFormState["errors"] = {};
  if (!title) errors.title = "Add a title.";
  if (title.length > 150) errors.title = "Keep the title under 150 characters.";
  if (!slug) errors.slug = "Add a web address using English letters or numbers.";
  if (!isPillar(pillar)) errors.pillar = "Choose a pillar.";
  if (excerpt.length > 300) errors.excerpt = "Keep the summary under 300 characters.";
  if (keyTakeaway.length > 400) errors.key_takeaway = "Keep this under 400 characters.";
  if (importantNote.length > 400) errors.important_note = "Keep this under 400 characters.";
  if (published && !plainText(content)) errors.content = "Write something before publishing.";
  const problem = newCover && coverProblem(newCover);
  if (problem) errors.cover = problem;
  if (Object.keys(errors).length > 0) return { errors };

  let coverUrl = checkbox(form, "remove_cover") ? null : (current?.cover_image_url ?? null);
  if (newCover) {
    coverUrl = await uploadCover(newCover);
    if (!coverUrl) {
      return {
        errors: { cover: "The upload did not work. Check that the blog-covers bucket exists." },
      };
    }
  }

  const input = {
    title,
    slug,
    content,
    excerpt,
    key_takeaway: keyTakeaway,
    important_note: importantNote,
    published,
    pillar: pillar as Pillar,
    cover_image_url: coverUrl,
  };
  const result = id ? await updatePost(id, input) : await createPost(input);

  if (result !== "saved") {
    if (newCover && coverUrl) await removeCover(coverUrl); // don't leave an unused picture behind
    return result === "duplicate-slug"
      ? { errors: { slug: "Another post already uses this web address." } }
      : { errors: { form: "Could not save. Please try again." } };
  }
  if (current?.cover_image_url && current.cover_image_url !== coverUrl) {
    await removeCover(current.cover_image_url);
  }

  refreshPublicPages();
  redirect("/admin/blog?notice=saved");
}

export async function deleteBlogPostAction(form: FormData) {
  await requireAdmin();
  const deleted = await deletePost(textField(form, "id"));
  refreshPublicPages();
  redirect(`/admin/blog?notice=${deleted ? "deleted" : "failed"}`);
}
