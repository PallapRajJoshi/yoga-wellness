/** MODEL: the only file that reads or writes the "testimonials" table. */
import { testimonials as sampleTestimonials } from "@/data/testimonials";
import {
  createPublicClient,
  createUserClient,
  isSupabaseConfigured,
  publicReadFailed,
} from "@/lib/supabase";
import type { Testimonial, TestimonialType } from "@/types";

/** One row of the table. Column names match supabase/schema.sql. */
export interface TestimonialRecord {
  id: string;
  name: string;
  quote: string;
  country: string;
  class_type: string;
  type: TestimonialType;
  rating: 4 | 5;
  consent: boolean;
  published: boolean;
}

export type TestimonialInput = Omit<TestimonialRecord, "id">;

const TABLE = "testimonials";

/* ---------- Admin (needs a logged-in admin) ---------- */

export async function listTestimonials(): Promise<TestimonialRecord[]> {
  const db = await createUserClient();
  const { data, error } = await db
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data as TestimonialRecord[];
}

export async function findTestimonial(id: string): Promise<TestimonialRecord | null> {
  const db = await createUserClient();
  const { data } = await db.from(TABLE).select("*").eq("id", id).maybeSingle();
  return data as TestimonialRecord | null;
}

export async function createTestimonial(input: TestimonialInput): Promise<boolean> {
  const db = await createUserClient();
  const { error } = await db.from(TABLE).insert(input);
  return !error;
}

export async function updateTestimonial(id: string, input: TestimonialInput): Promise<boolean> {
  const db = await createUserClient();
  const { data, error } = await db.from(TABLE).update(input).eq("id", id).select("id");
  return !error && data.length > 0;
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  const db = await createUserClient();
  const { data, error } = await db.from(TABLE).delete().eq("id", id).select("id");
  return !error && data.length > 0;
}

/* ---------- Public website ---------- */

/**
 * What visitors see. Once at least one real testimonial is published, only real ones are shown;
 * until then the sample ones from src/data/testimonials.ts stay in place.
 */
export async function getSiteTestimonials(): Promise<Testimonial[]> {
  if (!isSupabaseConfigured) return sampleTestimonials;

  const { data, error } = await createPublicClient()
    .from(TABLE)
    .select("*")
    .eq("published", true)
    .order("created_at", { ascending: false });
  if (error) {
    publicReadFailed("testimonials", error.message);
    return sampleTestimonials;
  }
  if (data.length === 0) return sampleTestimonials;

  return (data as TestimonialRecord[]).map((row) => ({
    id: row.id,
    quote: row.quote,
    name: row.name,
    country: row.country,
    classType: row.class_type,
    type: row.type,
    rating: row.rating,
  }));
}
