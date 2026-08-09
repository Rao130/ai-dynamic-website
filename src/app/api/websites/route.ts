import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, supabaseFetch } from "@/lib/supabase";

const projectSchema = z.object({
  businessName: z.string().trim().min(2).max(120),
  industryId: z.string().trim().min(1).max(50),
  tagline: z.string().trim().max(180).default(""),
  status: z.enum(["draft", "ready"]).default("draft"),
});

const toProject = (row: { id: string; name: string; industry_id: string; config: { tagline?: string; status?: "draft" | "ready" }; created_at: string }) => ({
  id: row.id,
  businessName: row.name,
  industryId: row.industry_id,
  tagline: row.config?.tagline ?? "",
  status: row.config?.status === "ready" ? "ready" : "draft",
  createdAt: row.created_at,
});

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64) || "website";
}

export async function GET(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
  const response = await supabaseFetch("/rest/v1/websites?select=id,name,industry_id,config,created_at&order=created_at.desc", {}, request.cookies.get("shapeshift-session")?.value);
  if (!response.ok) return NextResponse.json({ error: "Could not load projects." }, { status: 502 });
  const rows = await response.json() as Parameters<typeof toProject>[0][];
  return NextResponse.json({ projects: rows.map(toProject) });
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user) return NextResponse.json({ error: "Please sign in before creating a website." }, { status: 401 });
  const parsed = projectSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the website details." }, { status: 422 });
  const data = parsed.data;
  const body = { owner_id: user.id, slug: `${slugify(data.businessName)}-${crypto.randomUUID().slice(0, 8)}`, name: data.businessName, industry_id: data.industryId, config: { tagline: data.tagline, status: data.status } };
  const response = await supabaseFetch("/rest/v1/websites", { method: "POST", headers: { "Content-Type": "application/json", Prefer: "return=representation" }, body: JSON.stringify(body) }, request.cookies.get("shapeshift-session")?.value);
  if (!response.ok) return NextResponse.json({ error: "Could not save this website." }, { status: 502 });
  const [row] = await response.json() as Parameters<typeof toProject>[0][];
  if (!row) return NextResponse.json({ error: "Website was saved but no project was returned." }, { status: 502 });
  return NextResponse.json({ project: toProject(row) }, { status: 201 });
}
