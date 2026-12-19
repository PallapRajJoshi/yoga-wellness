"use server";

/** CONTROLLER for testimonials: check the form, then ask the model to save or delete. */
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { testimonialTypes } from "@/data/testimonials";
import {
  createTestimonial,
  deleteTestimonial,
  updateTestimonial,
  type TestimonialInput,
} from "@/models/testimonialModel";
import type { TestimonialType } from "@/types";
import { checkbox, requireAdmin, textField } from "./guards";

export interface TestimonialFormState {
  errors: Partial<Record<keyof TestimonialInput | "form", string>>;
  values?: TestimonialInput;
  attempt: number;
}

function readForm(form: FormData): TestimonialInput {
  return {
    name: textField(form, "name"),
    quote: textField(form, "quote"),
    country: textField(form, "country"),
    class_type: textField(form, "class_type"),
    type: textField(form, "type") as TestimonialType,
    rating: textField(form, "rating") === "4" ? 4 : 5,
    consent: checkbox(form, "consent"),
    published: checkbox(form, "published"),
  };
}

function check(item: TestimonialInput): TestimonialFormState["errors"] {
  const errors: TestimonialFormState["errors"] = {};
  if (!item.name) errors.name = "Add the person's name.";
  if (!item.quote) errors.quote = "Add what they said.";
  if (item.quote.length > 600) errors.quote = "Keep it under 600 characters.";
  if (!item.country) errors.country = "Add the country or city.";
  if (!item.class_type) errors.class_type = "Say what they joined.";
  if (!testimonialTypes.includes(item.type)) errors.type = "Choose a type.";
  if (item.published && !item.consent) {
    errors.consent = "Get their written consent before publishing.";
  }
  return errors;
}

function refreshPublicPages() {
  revalidatePath("/testimonials");
}

export async function saveTestimonialAction(
  previous: TestimonialFormState,
  form: FormData,
): Promise<TestimonialFormState> {
  await requireAdmin();
  const id = textField(form, "id");
  const values = readForm(form);
  const attempt = previous.attempt + 1;

  const errors = check(values);
  if (Object.keys(errors).length > 0) return { errors, values, attempt };

  const saved = id ? await updateTestimonial(id, values) : await createTestimonial(values);
  if (!saved) {
    return { errors: { form: "Could not save. Please try again." }, values, attempt };
  }

  refreshPublicPages();
  redirect("/admin/testimonials?notice=saved");
}

export async function deleteTestimonialAction(form: FormData) {
  await requireAdmin();
  const deleted = await deleteTestimonial(textField(form, "id"));
  refreshPublicPages();
  redirect(`/admin/testimonials?notice=${deleted ? "deleted" : "failed"}`);
}
