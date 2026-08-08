import { NextRequest } from "next/server";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function isSupabaseConfigured() {
  return Boolean(url && anonKey);
}

export function getBearerToken(request: NextRequest) {
  return request.cookies.get("shapeshift-session")?.value ?? "";
}

export async function supabaseFetch(path: string, init: RequestInit = {}, accessToken?: string) {
  if (!url || !anonKey) throw new Error("Supabase is not configured.");
  return fetch(`${url}${path}`, {
    ...init,
    headers: {
      apikey: anonKey,
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });
}

export async function getCurrentUser(request: NextRequest) {
  const token = getBearerToken(request);
  if (!token || !isSupabaseConfigured()) return null;
  const response = await supabaseFetch("/auth/v1/user", {}, token);
  if (!response.ok) return null;
  return response.json() as Promise<{ id: string; email?: string }>;
}
