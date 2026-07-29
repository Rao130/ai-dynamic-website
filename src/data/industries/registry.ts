import type { IndustryContent } from "../types";

import gym from "./gym.json";
import restaurant from "./restaurant.json";
import dentist from "./dentist.json";
import lawfirm from "./lawfirm.json";
import realestate from "./realestate.json";
import salon from "./salon.json";
import hotel from "./hotel.json";
import saas from "./saas.json";
import school from "./school.json";
import college from "./college.json";
import coaching from "./coaching.json";
import { ADDITIONAL_INDUSTRIES } from "./additional";

/**
 * INDUSTRY_REGISTRY is the single source of truth for every industry the
 * app can render. To add a brand-new industry (e.g. "veterinary"):
 *
 *   1. Duplicate any file in this folder, rename it `veterinary.json`.
 *   2. Fill in every field — types.ts documents and enforces the shape.
 *   3. Import it above and add it to the array below.
 *
 * That's it. No component touches this list directly by name — every
 * page, the picker, the sitemap, and the SEO metadata all derive from
 * this registry, so the app scales to any number of industries with zero
 * additional code.
 */
export const INDUSTRY_REGISTRY: IndustryContent[] = [
  gym as IndustryContent,
  restaurant as IndustryContent,
  dentist as IndustryContent,
  lawfirm as IndustryContent,
  realestate as IndustryContent,
  salon as IndustryContent,
  hotel as IndustryContent,
  saas as IndustryContent,
  school as IndustryContent,
  college as IndustryContent,
  coaching as IndustryContent,
  ...ADDITIONAL_INDUSTRIES,
];

export const DEFAULT_INDUSTRY_ID = INDUSTRY_REGISTRY[0]!.id;

export function getIndustryById(id: string): IndustryContent | undefined {
  return INDUSTRY_REGISTRY.find((industry) => industry.id === id);
}

export function getAllIndustryIds(): string[] {
  return INDUSTRY_REGISTRY.map((industry) => industry.id);
}

export function getIndustryCategories(): string[] {
  return Array.from(new Set(INDUSTRY_REGISTRY.map((i) => i.category)));
}

/**
 * Placeholder entries — these represent industries that are planned but
 * not yet fully authored. They still appear in the "Choose Your Business"
 * picker (grayed out / "coming soon") to communicate the roadmap without
 * shipping shallow, fabricated content. Removing an entry here as soon as
 * its real JSON file is registered above is the intended workflow.
 */
export const COMING_SOON_INDUSTRIES: { id: string; label: string; category: string }[] = [];

/** Fully live showcase demos with their own custom experience outside the data-driven template. */
export const SHOWCASE_DEMOS = [
  {
    id: "carpenter-3d",
    label: "Timber & Form",
    category: "Construction & Design",
    logoInitial: "3D",
    href: "/carpenter-3d",
    description: "Interactive 3D Carpenter Demo",
  },
];
