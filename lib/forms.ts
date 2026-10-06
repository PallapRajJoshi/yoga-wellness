/**
 * Client helper for every form on the site. Posts JSON to /api/enquiry.
 * Wire that route to your email/CRM provider (see app/api/enquiry/route.ts).
 */
export type FormType = "wellness-plan" | "newsletter" | "corporate" | "contact" | "senior-intro";

export async function submitForm(type: FormType, data: Record<string, unknown>) {
  const res = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type, data }),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(body.error ?? "Something went wrong. Please try again.");
  }
  return true;
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
export const isPhone = (v: string) => v.replace(/[^\d]/g, "").length >= 7;
