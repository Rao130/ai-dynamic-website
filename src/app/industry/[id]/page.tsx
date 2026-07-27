import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  INDUSTRY_REGISTRY,
  getIndustryById,
} from "@/data/industries/registry";
import { buildIndustryMetadata, buildIndustrySchema } from "@/lib/seo";
import { IndustryLandingRedirect } from "./IndustryLandingRedirect";

interface PageProps {
  params: { id: string };
}

/**
 * Pre-renders one static path per registered industry (SSG), so search
 * engines get real, unique, server-rendered <title>/<meta> tags and
 * JSON-LD for every business type — not just the client-rendered SPA at
 * "/". Since INDUSTRY_REGISTRY drives this, every new industry JSON file
 * automatically gets its own indexable, correctly-tagged URL for free.
 */
export function generateStaticParams() {
  return INDUSTRY_REGISTRY.map((industry) => ({ id: industry.id }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const industry = getIndustryById(params.id);
  if (!industry) return {};
  return buildIndustryMetadata(industry);
}

export default function IndustrySeoPage({ params }: PageProps) {
  const industry = getIndustryById(params.id);
  if (!industry) notFound();

  const schema = buildIndustrySchema(industry);

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/*
        This route exists primarily for SEO (unique server-rendered
        metadata + schema per industry). The actual interactive UI lives
        in the client-side app at "/", so we hand off there immediately
        with the right industry pre-selected via ?industry=<id>.
      */}
      <IndustryLandingRedirect industryId={industry.id} />
    </>
  );
}
