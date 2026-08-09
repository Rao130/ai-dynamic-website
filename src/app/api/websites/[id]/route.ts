import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, supabaseFetch } from "@/lib/supabase";

const updateSchema = z.object({ businessName: z.string().trim().min(2).max(120), tagline: z.string().trim().max(180), status: z.enum(["draft", "ready"]) });
const validId = z.string().uuid();

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await getCurrentUser(request);
  const id = validId.safeParse(params.id);
  const body = updateSchema.safeParse(await request.json().catch(() => null));
  if (!user || !id.success) return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  if (!body.success) return NextResponse.json({ error: "Please check the website details." }, { status: 422 });
  const response = await supabaseFetch(`/rest/v1/websites?id=eq.${id.data}`, { method: "PATCH", headers: { "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify({ name: body.data.businessName, config: { tagline: body.data.tagline, status: body.data.status } }) }, request.cookies.get("shapeshift-session")?.value);
  if (!response.ok) return NextResponse.json({ error: "Could not update this website." }, { status: 502 });
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const user = await getCurrentUser(request);
  const id = validId.safeParse(params.id);
  if (!user || !id.success) return NextResponse.json({ error: "Not authorized." }, { status: 401 });
  const response = await supabaseFetch(`/rest/v1/websites?id=eq.${id.data}`, { method: "DELETE" }, request.cookies.get("shapeshift-session")?.value);
  if (!response.ok) return NextResponse.json({ error: "Could not delete this website." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
