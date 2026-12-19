"use client";

/** VIEW: the form for adding or editing a testimonial. */
import { useActionState } from "react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import {
  saveTestimonialAction,
  type TestimonialFormState,
} from "@/controllers/testimonialController";
import type { TestimonialRecord } from "@/models/testimonialModel";
import { Checkbox, Notice, PageHeading, panelClasses } from "./parts";

const start: TestimonialFormState = { errors: {}, attempt: 0 };

const blank = {
  name: "",
  quote: "",
  country: "India",
  class_type: "",
  type: "Classes",
  rating: 5,
  consent: false,
  published: false,
};

export function TestimonialFormView({
  item,
  types,
}: {
  /** The testimonial being edited, or null when adding one. */
  item: TestimonialRecord | null;
  types: string[];
}) {
  const [state, submit, pending] = useActionState(saveTestimonialAction, start);
  const values = state.values ?? item ?? blank;
  const { errors } = state;

  return (
    <>
      <PageHeading title={item ? "Edit testimonial" : "New testimonial"} />
      {errors.form && <Notice tone="bad">{errors.form}</Notice>}
      {state.attempt > 0 && !errors.form && (
        <Notice tone="bad">Please fix the highlighted fields.</Notice>
      )}

      <form key={state.attempt} action={submit} className={`${panelClasses} flex flex-col gap-6`}>
        <input type="hidden" name="id" value={item?.id ?? ""} />

        <Textarea
          id="quote"
          name="quote"
          label="What they said"
          defaultValue={values.quote}
          error={errors.quote}
          rows={4}
          required
        />
        <div className="grid gap-6 md:grid-cols-2">
          <Input
            id="name"
            name="name"
            label="Name"
            defaultValue={values.name}
            error={errors.name}
            placeholder="Priya S."
            required
          />
          <Input
            id="country"
            name="country"
            label="Country or city"
            defaultValue={values.country}
            error={errors.country}
            required
          />
          <Input
            id="class_type"
            name="class_type"
            label="What they joined"
            defaultValue={values.class_type}
            error={errors.class_type}
            placeholder="1:1 yoga sessions"
            required
          />
          <Select
            id="type"
            name="type"
            label="Group on the website"
            defaultValue={values.type}
            error={errors.type}
            options={types.map((t) => ({ value: t, label: t }))}
          />
          <Select
            id="rating"
            name="rating"
            label="Stars"
            defaultValue={String(values.rating)}
            options={[
              { value: "5", label: "5 stars" },
              { value: "4", label: "4 stars" },
            ]}
          />
        </div>

        <Checkbox
          name="consent"
          label="I have this person's written consent to show it"
          defaultChecked={values.consent}
          error={errors.consent}
        />
        <Checkbox
          name="published"
          label="Published"
          hint="Needs consent. Unticked testimonials are only visible to admins."
          defaultChecked={values.published}
        />

        <div className="flex flex-wrap gap-3 border-t border-charcoal/10 pt-6">
          <Button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Save testimonial"}
          </Button>
          <Button href="/admin/testimonials" variant="secondary">
            Cancel
          </Button>
        </div>
      </form>
    </>
  );
}
