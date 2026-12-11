/**
 * Where health assessments go once they pass validation.
 *
 * There is NO storage connected yet. Until these environment variables are set in
 * Vercel (Project → Settings → Environment Variables), submissions are refused with a
 * clear message and nothing is stored:
 *
 *   ASSESSMENT_WEBHOOK_URL     HTTPS endpoint of a private, access-controlled store
 *                              (for example a HIPAA/GDPR-suitable form backend or your
 *                              own API that saves to encrypted, private storage)
 *   ASSESSMENT_WEBHOOK_SECRET  Shared secret sent as a Bearer token
 *
 * The receiving service is responsible for encryption at rest, access limited to
 * authorised staff, retention and deletion. Never point this at a public bucket,
 * a shared spreadsheet or an ordinary email inbox.
 */

export type StoreResult =
  { ok: true; reference: string } | { ok: false; reason: "not_configured" | "upstream_error" };

export function isStorageConfigured() {
  const url = process.env.ASSESSMENT_WEBHOOK_URL;
  return Boolean(url && url.startsWith("https://") && process.env.ASSESSMENT_WEBHOOK_SECRET);
}

export async function storeAssessment(payload: {
  program: string;
  contact: { name: string; email: string; phone: string };
  answers: Record<string, string | string[]>;
  files: File[];
}): Promise<StoreResult> {
  if (!isStorageConfigured()) return { ok: false, reason: "not_configured" };

  const reference = `AS-${Date.now().toString(36).toUpperCase()}-${crypto
    .randomUUID()
    .slice(0, 4)
    .toUpperCase()}`;

  const body = new FormData();
  body.set(
    "data",
    JSON.stringify({
      reference,
      submittedAt: new Date().toISOString(),
      program: payload.program,
      contact: payload.contact,
      answers: payload.answers,
    }),
  );
  for (const file of payload.files) body.append("files", file, file.name);

  try {
    const res = await fetch(process.env.ASSESSMENT_WEBHOOK_URL!, {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.ASSESSMENT_WEBHOOK_SECRET}` },
      body,
      cache: "no-store",
    });
    if (!res.ok) return { ok: false, reason: "upstream_error" };
    return { ok: true, reference };
  } catch {
    return { ok: false, reason: "upstream_error" };
  }
}
