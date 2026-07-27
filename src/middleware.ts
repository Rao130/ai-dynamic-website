import { NextResponse, type NextRequest } from "next/server";

/**
 * Lightweight edge middleware. Two responsibilities:
 *
 *  1. Attach a per-request id header, useful for correlating logs when
 *     debugging the /api/contact and /api/chat routes in production.
 *  2. Reject obviously malformed API requests early (wrong content-type)
 *     before they reach route handlers — a cheap first line of defense
 *     that complements the Zod validation done in each route.
 *
 * Real bot/DDoS mitigation (Cloudflare, Vercel Firewall, etc.) should sit
 * in front of this in production — middleware alone is not a substitute.
 */
export function middleware(request: NextRequest) {
  const requestId = crypto.randomUUID();

  if (request.nextUrl.pathname.startsWith("/api/") && request.method === "POST") {
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json({ error: "Unsupported content type." }, { status: 415 });
    }
  }

  const response = NextResponse.next();
  response.headers.set("x-request-id", requestId);
  return response;
}

export const config = {
  matcher: ["/api/:path*"],
};
