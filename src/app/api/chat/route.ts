import { NextRequest, NextResponse } from "next/server";
import { chatMessageSchema } from "@/lib/validation";
import { sanitizeText } from "@/lib/utils";
import { rateLimit } from "@/lib/rate-limit";
import { getIndustryById } from "@/data/industries/registry";
import type { IndustryContent } from "@/data/types";

/**
 * POST /api/chat
 *
 * This route powers the floating AI assistant widget. It's implemented
 * as a deterministic, keyword-matching responder over the active
 * industry's own JSON content — so replies are always accurate to that
 * business (real hours, real prices, real FAQs) with zero hallucination
 * risk and zero external API cost.
 *
 * ---- Upgrading to a real LLM (e.g. Claude) ----
 * Swap `buildRuleBasedReply()` below for a call like:
 *
 *   const response = await fetch("https://api.anthropic.com/v1/messages", {
 *     method: "POST",
 *     headers: {
 *       "x-api-key": process.env.ANTHROPIC_API_KEY!,
 *       "anthropic-version": "2023-06-01",
 *       "content-type": "application/json",
 *     },
 *     body: JSON.stringify({
 *       model: "claude-sonnet-4-6",
 *       max_tokens: 300,
 *       system: buildSystemPrompt(industry), // serialize industry JSON as grounding context
 *       messages: [{ role: "user", content: message }],
 *     }),
 *   });
 *
 * Keep the rate limiting and input validation below either way — they
 * protect your API budget as much as your database.
 */
export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const { success } = rateLimit(`chat:${ip}`, { limit: 20, windowMs: 60_000 });
  if (!success) {
    return NextResponse.json({ error: "Too many messages. Please slow down." }, { status: 429 });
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

  const parsed = chatMessageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid message." }, { status: 422 });
  }

  const industry = getIndustryById(parsed.data.industryId);
  if (!industry) {
    return NextResponse.json({ error: "Unknown business." }, { status: 400 });
  }

  const cleanMessage = sanitizeText(parsed.data.message);
  const reply = buildRuleBasedReply(cleanMessage, industry);

  return NextResponse.json({ reply });
}

function buildRuleBasedReply(message: string, industry: IndustryContent): string {
  const q = message.toLowerCase();

  // 1. Direct FAQ match — return the closest matching FAQ answer.
  const faqHit = industry.faqs.find((faq) =>
    faq.question
      .toLowerCase()
      .split(/\W+/)
      .some((word) => word.length > 3 && q.includes(word))
  );
  if (faqHit) return faqHit.answer;

  // 2. Hours / location / contact intent.
  if (/\b(hours|open|close|location|address|where)\b/.test(q)) {
    return `We're located at ${industry.contact.address}. Our hours are ${industry.contact.hours}. Feel free to call us at ${industry.contact.phone}.`;
  }

  // 3. Pricing intent.
  if (/\b(price|pricing|cost|how much|fee|plan)\b/.test(q)) {
    const plan = industry.pricing[0];
    return plan
      ? `Our plans start at ${plan.name} for ${plan.price}${plan.period ?? ""}. We also offer ${industry.pricing
          .slice(1)
          .map((p) => p.name)
          .join(" and ")}. Want me to connect you with our team for a custom quote?`
      : "Pricing varies by service — I'd recommend reaching out via the contact form for a personalized quote.";
  }

  // 4. Services intent.
  if (/\b(service|offer|do you|provide|help with)\b/.test(q)) {
    const names = industry.services.slice(0, 3).map((s) => s.title).join(", ");
    return `We offer a range of services including ${names}, and more. Want details on any of these?`;
  }

  // 5. Booking / contact intent.
  if (/\b(book|appointment|reserve|schedule|contact|talk|speak)\b/.test(q)) {
    return `I'd love to help you get started! You can fill out the contact form below, call us at ${industry.contact.phone}, or email ${industry.contact.email}.`;
  }

  // 6. Greeting.
  if (/\b(hi|hello|hey)\b/.test(q)) {
    return `Hello! Welcome to ${industry.companyName}. Ask me about our services, pricing, or hours — I'm happy to help.`;
  }

  // 7. Fallback.
  return `Thanks for your message! For anything specific, our team is best placed to help — you can reach ${industry.companyName} directly at ${industry.contact.email} or via the contact form below.`;
}
