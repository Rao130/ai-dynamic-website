import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";
import { sanitizeText } from "@/lib/utils";
import { rateLimit } from "@/lib/rate-limit";
import { getIndustryById } from "@/data/industries/registry";

/**
 * POST /api/contact
 *
 * Security measures applied here:
 *  - Rate limiting per client IP (5 requests / minute)
 *  - Full server-side re-validation with Zod (never trust client validation)
 *  - Honeypot field check (silently "succeeds" for bots without processing)
 *  - HTML-tag stripping on every free-text field before persistence/forwarding
 *  - No reflected user input is ever returned unescaped in the response
 *
 * In production, replace the `sendNotification` stub with an actual email
 * provider (Resend, Postmark, SES) or CRM webhook call.
 */
export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const { success } = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 60_000 });
  if (!success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (new TextEncoder().encode(text).byteLength > 16_384) {
      return NextResponse.json({ error: "Request body is too large." }, { status: 413 });
    }
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 422 }
    );
  }

  // Honeypot triggered — pretend success so bots don't learn to avoid it.
  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const industry = getIndustryById(parsed.data.industryId);
  if (!industry) {
    return NextResponse.json({ error: "Unknown business." }, { status: 400 });
  }

  const submission = {
    name: sanitizeText(parsed.data.name),
    email: parsed.data.email, // already validated as an email by Zod
    phone: parsed.data.phone ? sanitizeText(parsed.data.phone) : undefined,
    message: sanitizeText(parsed.data.message),
    industry: industry.companyName,
    submittedAt: new Date().toISOString(),
  };

  await sendNotification(submission);

  return NextResponse.json({ ok: true });
}

/**
 * Stub notification sender. Swap this for a real integration — e.g.:
 *   await resend.emails.send({ to: industry.contact.email, ... })
 * Kept as a no-op + log here since this demo has no mail provider configured.
 */
async function sendNotification(submission: Record<string, unknown>) {
  // Do not log contact name, email, phone, or message: logs often have broad access/retention.
  console.info("[contact] Accepted submission", {
    industry: submission.industry,
    submittedAt: submission.submittedAt,
  });
}
