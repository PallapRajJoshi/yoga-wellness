"use client";

/** VIEW: the form for writing a new post or editing one. */
import Image from "next/image";
import { startTransition, useActionState, useEffect, useState } from "react";
import { ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { saveBlogPostAction, type BlogFormState } from "@/controllers/blogController";
import { COVER_TYPES, coverProblem, PILLARS, slugify } from "@/models/blogContent";
import type { BlogPost } from "@/models/blogModel";
import { Checkbox, Notice, PageHeading, panelClasses } from "./parts";
import { RichTextEditor } from "./RichTextEditor";

const start: BlogFormState = { errors: {} };

export function BlogFormView({ post }: { post: BlogPost | null }) {
  const [state, submit, pending] = useActionState(saveBlogPostAction, start);
  const { errors } = state;

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  // A new post's address follows the title until you type your own. A saved one never changes by itself.
  const [ownSlug, setOwnSlug] = useState(Boolean(post));

  const [preview, setPreview] = useState<string | null>(null);
  const [fileProblem, setFileProblem] = useState<string | null>(null);
  useEffect(() => () => void (preview && URL.revokeObjectURL(preview)), [preview]);

  function chooseCover(input: HTMLInputElement) {
    const file = input.files?.[0];
    const problem = file ? coverProblem(file) : null;
    if (problem) input.value = "";
    setFileProblem(problem);
    setPreview(file && !problem ? URL.createObjectURL(file) : null);
  }

  const shown = preview ?? post?.cover_image_url;
  const coverError = fileProblem ?? errors.cover;

  return (
    <>
      <PageHeading title={post ? "Edit post" : "New post"} />
      {errors.form && <Notice tone="bad">{errors.form}</Notice>}
      {Object.keys(errors).length > 0 && !errors.form && (
        <Notice tone="bad">Please fix the highlighted fields.</Notice>
      )}

      {/*
        Sent with onSubmit rather than action={...}, so React does not clear the form
        (and the chosen picture) when something needs fixing.
      */}
      <form
        method="post"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          startTransition(() => submit(data));
        }}
        className="grid gap-6 lg:grid-cols-[1fr_340px] lg:items-start"
      >
        <input type="hidden" name="id" value={post?.id ?? ""} />

        <div className={`${panelClasses} flex min-w-0 flex-col gap-6`}>
          <Input
            id="title"
            name="title"
            label="Title"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
              if (!ownSlug) setSlug(slugify(event.target.value));
            }}
            error={errors.title}
            required
          />
          <div className="flex flex-col gap-2">
            <Input
              id="slug"
              name="slug"
              label="Web address (slug)"
              value={slug}
              onChange={(event) => {
                setSlug(event.target.value);
                setOwnSlug(event.target.value !== "");
              }}
              onBlur={() => setSlug(slugify(slug || title))}
              error={errors.slug}
            />
            <p className="text-sm text-charcoal/70">
              The post appears at /blog/{slug || "your-title"}
            </p>
          </div>
          <Textarea
            id="excerpt"
            name="excerpt"
            label="Short summary (optional)"
            defaultValue={post?.excerpt}
            error={errors.excerpt}
            rows={2}
            className="min-h-24"
            placeholder="Left empty, the first lines of the article are used."
          />
          <RichTextEditor name="content" initial={post?.content ?? ""} error={errors.content} />
          <p className="text-sm text-charcoal/75">
            Using the Quote button: a short quote is shown large, as a pull-quote. Start a quote
            with &quot;Tip:&quot; or &quot;Key takeaway:&quot; to make a green box.
          </p>
          <Textarea
            id="key_takeaway"
            name="key_takeaway"
            label="Key takeaway (optional)"
            defaultValue={post?.key_takeaway}
            error={errors.key_takeaway}
            rows={2}
            className="min-h-24"
            placeholder="One thing to remember. Shown in a green box at the end of the post."
          />
          <Textarea
            id="important_note"
            name="important_note"
            label="Important note (optional)"
            defaultValue={post?.important_note}
            error={errors.important_note}
            rows={2}
            className="min-h-24"
            placeholder="Shown under Important, above the usual health note."
          />
        </div>

        <div className={`${panelClasses} flex flex-col gap-6`}>
          <Checkbox
            name="published"
            label="Published"
            hint="Off means draft: only admins can see it."
            defaultChecked={post?.published ?? false}
            toggle
          />
          <Select
            id="pillar"
            name="pillar"
            label="Pillar"
            defaultValue={post?.pillar ?? "yoga"}
            error={errors.pillar}
            options={[...PILLARS]}
          />

          <div className="flex flex-col gap-3">
            <label htmlFor="cover" className="text-base font-medium">
              Cover picture
            </label>
            <div className="relative grid aspect-[3/2] place-items-center overflow-hidden rounded-2xl bg-sage-100">
              {shown ? (
                <Image src={shown} alt="Cover preview" fill unoptimized className="object-cover" />
              ) : (
                <ImagePlus aria-hidden className="size-10 text-sage-deep/60" />
              )}
            </div>
            <input
              id="cover"
              name="cover"
              type="file"
              accept={COVER_TYPES.join(",")}
              onChange={(event) => chooseCover(event.target)}
              aria-describedby="cover-help"
              className="w-full text-sm file:mr-3 file:min-h-11 file:cursor-pointer file:rounded-full file:border-0 file:bg-sage-100 file:px-5 file:font-medium file:text-sage-deep hover:file:bg-sage-deep hover:file:text-white"
            />
            <p id="cover-help" className="text-sm text-charcoal/70">
              JPG, PNG or WebP, up to 4 MB. A wide picture looks best.
            </p>
            {coverError && (
              <p role="alert" className="text-sm font-medium text-terracotta-deep">
                {coverError}
              </p>
            )}
            {post?.cover_image_url && !preview && (
              <Checkbox name="remove_cover" label="Remove this picture" defaultChecked={false} />
            )}
          </div>

          <div className="flex flex-wrap gap-3 border-t border-charcoal/10 pt-6">
            <Button type="submit" disabled={pending}>
              {pending ? "Saving..." : "Save post"}
            </Button>
            <Button href="/admin/blog" variant="secondary">
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </>
  );
}
