import { NextResponse } from "next/server";

const TYPES = new Set(["wellness-plan", "newsletter", "corporate", "contact", "senior-intro"]);

/**
 * Receives every form submission on the site.
 * TODO (REPLACE): forward `data` to your email service, CRM or sheet — e.g. Resend, Postmark,
 * Mailchimp (newsletter), HubSpot, or a Google Sheets webhook. Until then submissions are only logged.
 */
export async function POST(request: Request) {
  let body: { type?: string; data?: Record<string, unknown> };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!body.type || !TYPES.has(body.type) || !body.data || typeof body.data !== "object") {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const email = String(body.data.email ?? "");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 422 });
  }

  // Basic size guard against abuse.
  if (JSON.stringify(body.data).length > 10_000) {
    return NextResponse.json({ error: "Submission too large." }, { status: 413 });
  }

  console.info(`[enquiry:${body.type}]`, body.data);
  return NextResponse.json({ ok: true });
}
