"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/**
 * Immediately hands off to the interactive single-page app at "/" with
 * the requested industry pre-selected via query param. Search engines
 * still see and index the fully server-rendered metadata + JSON-LD from
 * the parent page before this redirect fires client-side.
 */
export function IndustryLandingRedirect({ industryId }: { industryId: string }) {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/?industry=${industryId}`);
  }, [industryId, router]);

  return null;
}
