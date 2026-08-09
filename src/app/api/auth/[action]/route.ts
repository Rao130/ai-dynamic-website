import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured, supabaseFetch } from "@/lib/supabase";
import { z } from "zod";

const credentialsSchema = z.object({ email: z.string().email().max(120), password: z.string().min(8).max(128) });

export async function POST(request: NextRequest, { params }: { params: { action: string } }) {
  if (!isSupabaseConfigured()) return NextResponse.json({ error: "Authentication is not configured yet." }, { status: 503 });
  if (params.action === "signout") {
    const response = NextResponse.json({ ok: true });
    response.cookies.set("shapeshift-session", "", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 0 });
    return response;
  }
  const parsed = credentialsSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please enter a valid email and password (8+ characters)." }, { status: 422 });
  const path = params.action === "signup" ? "/auth/v1/signup" : "/auth/v1/token?grant_type=password";
  if (!["signup", "signin"].includes(params.action)) return NextResponse.json({ error: "Unknown action." }, { status: 404 });
  const upstream = await supabaseFetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
  const data = await upstream.json().catch(() => ({}));
  if (!upstream.ok) {
    // Do not return Supabase's raw payload: it can expose implementation
    // details. A 401 here is configuration-related during signup/signin.
    const error = upstream.status === 401
      ? "Supabase rejected the project credentials. Use the Project URL and Publishable key from the same Supabase project, then restart the dev server."
      : "Authentication failed. Check your credentials or confirm your email.";
    return NextResponse.json({ error }, { status: upstream.status === 401 ? 401 : 400 });
  }
  const response = NextResponse.json({ ok: true, needsEmailConfirmation: !data.access_token });
  if (data.access_token) response.cookies.set("shapeshift-session", data.access_token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return response;
}
