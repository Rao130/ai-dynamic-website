import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, isSupabaseConfigured } from "@/lib/supabase";

export async function GET(request: NextRequest) {
  if (!isSupabaseConfigured()) return NextResponse.json({ configured: false });
  const user = await getCurrentUser(request);
  return NextResponse.json({ configured: true, user });
}
