import type { Metadata } from "next";
import type { IndustryContent } from "@/data/types";
import { themedImage } from "./utils";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://shapeshift-agency-demo.vercel.app";
const AGENCY_NAME = "Shapeshift Studio";

/**
 * Builds full Next.js Metadata (title, description, Open Graph, Twitter
 * Card) for a given industry. Every industry therefore ships its own
 * unique, real SEO payload — nothing generic or duplicated across pages.
 */
export function buildIndustryMetadata(industry: IndustryContent): Metadata {
  const ogImage = themedImage(industry.seo.ogImageQuery, 1200, 630);

  return {
    title: industry.seo.title,
    description: industry.seo.description,
    keywords: industry.seo.keywords,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: `${SITE_URL}/?industry=${industry.id}` },
    openGraph: {
      type: "website",
      siteName: `${industry.companyName} — powered by ${AGENCY_NAME}`,
      title: industry.seo.title,
      description: industry.seo.description,
      url: `${SITE_URL}/?industry=${industry.id}`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: industry.companyName }],
    },
    twitter: {
      card: "summary_large_image",
      title: industry.seo.title,
      description: industry.seo.description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}

/**
 * Builds a Schema.org JSON-LD object for the active industry. Rendered
 * into a <script type="application/ld+json"> tag by the page.
 */
export function buildIndustrySchema(industry: IndustryContent) {
  return {
    "@context": "https://schema.org",
    "@type": industry.seo.schemaType,
    name: industry.companyName,
    description: industry.seo.description,
    image: themedImage(industry.heroImageQuery, 1200, 630),
    telephone: industry.contact.phone,
    email: industry.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: industry.contact.address,
    },
    openingHours: industry.contact.hours,
    aggregateRating:
      industry.testimonials.length > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: (
              industry.testimonials.reduce((sum, t) => sum + t.rating, 0) /
              industry.testimonials.length
            ).toFixed(1),
            reviewCount: industry.testimonials.length,
          }
        : undefined,
  };
}

export { SITE_URL, AGENCY_NAME };
