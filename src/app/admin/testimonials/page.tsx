/**
 * Route /admin/testimonials
 *   /admin/testimonials             the list
 *   /admin/testimonials?edit=new    the form, empty
 *   /admin/testimonials?edit=<id>   the form, filled with that testimonial
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/controllers/guards";
import { testimonialTypes } from "@/data/testimonials";
import { isSupabaseConfigured } from "@/lib/supabase";
import { findTestimonial, listTestimonials } from "@/models/testimonialModel";
import { AdminShell } from "@/views/admin/AdminShell";
import { Notice, ResultNotice } from "@/views/admin/parts";
import { SetupNotice } from "@/views/admin/SetupNotice";
import { TestimonialFormView } from "@/views/admin/TestimonialFormView";
import { TestimonialListView } from "@/views/admin/TestimonialListView";

export const metadata: Metadata = { title: "Testimonials" };

export default async function TestimonialAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; notice?: string }>;
}) {
  if (!isSupabaseConfigured) return <SetupNotice />;
  const admin = await requireAdmin();
  const { edit, notice } = await searchParams;

  if (edit) {
    const item = edit === "new" ? null : await findTestimonial(edit);
    if (edit !== "new" && !item) notFound();
    return (
      <AdminShell active="testimonials" email={admin.email}>
        <TestimonialFormView key={edit} item={item} types={testimonialTypes} />
      </AdminShell>
    );
  }

  const items = await listTestimonials().catch(() => null);
  return (
    <AdminShell active="testimonials" email={admin.email}>
      <ResultNotice notice={notice} />
      {items ? (
        <TestimonialListView items={items} />
      ) : (
        <Notice tone="bad">
          Could not load the testimonials. Has supabase/schema.sql been run?
        </Notice>
      )}
    </AdminShell>
  );
}
