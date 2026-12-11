import { assessmentFieldNames, getHealthProgram, uploadRules } from "@/data/healthPrograms";
import { storeAssessment } from "@/lib/assessmentStorage";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/;

/** Check real file contents, not just the name or browser-reported type. */
async function sniff(file: File): Promise<"application/pdf" | "image/png" | "image/jpeg" | null> {
  const b = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return "application/pdf";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  return null;
}

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > uploadRules.maxTotalBytes + 256 * 1024)
    return json(413, {
      error: "Your files are too large. Please keep uploads under 4 MB in total.",
    });

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json(400, { error: "We could not read the form. Please try again." });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (String(form.get("website") ?? "")) return json(200, { ok: true, reference: "received" });

  const program = getHealthProgram(String(form.get("program") ?? ""));
  if (!program) return json(400, { error: "Unknown program." });

  const name = String(form.get("fullName") ?? "")
    .trim()
    .slice(0, 100);
  const email = String(form.get("email") ?? "")
    .trim()
    .slice(0, 150);
  const phone = String(form.get("phone") ?? "")
    .trim()
    .slice(0, 25);
  if (!name || !EMAIL_RE.test(email) || !PHONE_RE.test(phone))
    return json(400, { error: "Please check your name, email and contact number." });
  if (form.get("consent") !== "yes")
    return json(400, { error: "Please confirm you agree to us using your information." });

  // Only accept fields that belong to this program's assessment.
  const fields = program.assessment.flatMap((s) => s.fields);
  const answers: Record<string, string | string[]> = {};
  for (const key of assessmentFieldNames(program)) {
    const field = fields.find((f) => f.name === key)!;
    if (field.type === "file") continue;
    if (field.type === "chips") {
      const values = form
        .getAll(key)
        .map((v) => String(v))
        .filter((v) => field.options?.includes(v));
      if (field.required && values.length === 0)
        return json(400, { error: `Please answer: ${field.label}.` });
      answers[key] = values;
      continue;
    }
    const value = String(form.get(key) ?? "")
      .trim()
      .slice(0, 2000);
    if (field.required && !value) return json(400, { error: `Please answer: ${field.label}.` });
    if (field.type === "number" && value) {
      const n = Number(value);
      if (
        !Number.isFinite(n) ||
        (field.min !== undefined && n < field.min) ||
        (field.max !== undefined && n > field.max)
      )
        return json(400, { error: `Please check: ${field.label}.` });
    }
    if (field.type === "select" && value && !field.options?.includes(value))
      return json(400, { error: `Please check: ${field.label}.` });
    answers[key] = value;
  }

  const files = form.getAll("reports").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length > uploadRules.maxFiles)
    return json(400, { error: `Please upload up to ${uploadRules.maxFiles} files.` });
  const total = files.reduce((sum, f) => sum + f.size, 0);
  if (total > uploadRules.maxTotalBytes)
    return json(413, {
      error: "Your files are too large. Please keep uploads under 4 MB in total.",
    });
  for (const f of files) {
    if (!(await sniff(f)))
      return json(415, { error: `"${f.name.slice(0, 60)}" is not a PDF, JPG or PNG file.` });
  }

  const result = await storeAssessment({
    program: program.slug,
    contact: { name, email, phone },
    answers,
    files,
  });

  if (!result.ok) {
    return json(503, {
      error:
        result.reason === "not_configured"
          ? "Online assessments are not open yet. Please book a free consultation and we will collect your details securely."
          : "Something went wrong on our side. Please try again later or book a free consultation.",
      reason: result.reason,
    });
  }
  return json(200, { ok: true, reference: result.reference });
}
