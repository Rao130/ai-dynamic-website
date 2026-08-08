import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merges Tailwind classes safely, resolving conflicts (last one wins). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Builds a deterministic, themed placeholder image URL from a plain-text
 * query string. Every distinct query always resolves to the same image,
 * so a given industry's gallery/hero stays visually consistent across
 * reloads. Swap `themedImage()` for a real CMS/DAM asset resolver (or an
 * Unsplash API call with a server-side key) in production — the rest of
 * the app only ever calls this one function, so that's a one-line change.
 */
export function themedImage(query: string, width = 1600, height = 1000) {
  const photoId = getIndustryPhotoId(query);
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=85`;
}

/** Maps content keywords to curated, stable images for each industry. */
function getIndustryPhotoId(query: string) {
  const q = query.toLowerCase();
  const matches: [string, string][] = [
    ["school|student|classroom|learning|college|coaching", "photo-1509062522246-3755977927d7"],
    ["music", "photo-1520523839897-bd0b52f945a0"],
    ["restaurant|food|dining|chef", "photo-1515003197210-e0cd71810b5f"],
    ["bakery|pastry", "photo-1509440159596-0249088772ff"],
    ["gym|fitness|yoga|workout", "photo-1534438327276-14e5300c3a48"],
    ["dentist|dental", "photo-1606811971618-4486d14f3f99"],
    ["vet|pet|animal", "photo-1548199973-03cce0bbc87b"],
    ["law|legal", "photo-1589829545856-d10d557cf95f"],
    ["realestate|property|home", "photo-1600585154340-be6161a56a0c"],
    ["salon|spa|beauty", "photo-1560066984-138dadb4c035"],
    ["hotel|resort", "photo-1566073771259-6a8506099945"],
    ["travel|journey|flight", "photo-1488646953014-85cb44e25828"],
    ["construction|build", "photo-1503387762-592deb58ef4e"],
    ["architect", "photo-1497366811353-6870744d04b2"],
    ["interior|furniture", "photo-1618221195710-dd6b41faaea6"],
    ["photograph|camera|portfolio", "photo-1452780212940-6f5c0d14d848"],
    ["fashion", "photo-1445205170230-053b83016050"],
    ["jewelry", "photo-1515562141207-7a88fb7ce338"],
    ["car|motor", "photo-1503376780353-7e6692767b70"],
    ["electronic|tech|cyber|software|startup", "photo-1498049794561-7780e7231661"],
    ["finance|insurance|investment", "photo-1551836022-d5d88e9218df"],
    ["logistics|delivery|warehouse", "photo-1586528116311-ad8dd3c8310d"],
    ["ecommerce|commerce|retail", "photo-1556742049-0cfed4f6a45d"],
    ["event|wedding", "photo-1519167758481-83f550bb49b3"],
    ["ngo|community", "photo-1488521787991-ed7bbaae773c"],
  ];
  return matches.find(([pattern]) => new RegExp(pattern).test(q))?.[1] ?? "photo-1497366754035-f200968a6e72";
}

/** Formats a number for the animated stat counters (e.g. 3200 -> "3,200"). */
export function formatStatNumber(value: number): string {
  if (value % 1 !== 0) return value.toFixed(1);
  return new Intl.NumberFormat("en-US").format(value);
}

/** Simple slugify helper, used for anchor ids and form field names. */
export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

/** Strips any HTML tags and trims whitespace — first line of defense against XSS in user-submitted text. */
export function sanitizeText(input: string): string {
  return input.replace(/<[^>]*>?/gm, "").trim();
}
