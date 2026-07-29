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
  const tags = getIndustryImageTags(query);
  const lock = hashString(`${query}-${width}-${height}`);
  return `https://loremflickr.com/${width}/${height}/${tags}?lock=${lock}`;
}

/** Maps content keywords to photo tags so every demo receives relevant imagery. */
function getIndustryImageTags(query: string) {
  const q = query.toLowerCase();
  const matches: [string, string[]][] = [
    ["school|student|classroom|learning|college|coaching|mentor|music", ["education", "classroom", "students"]],
    ["restaurant|food|dining|chef|bakery|pastry", ["restaurant", "food", "chef"]],
    ["gym|fitness|yoga|workout", ["fitness", "gym", "workout"]],
    ["dentist|dental", ["dentist", "dental", "clinic"]],
    ["vet|pet|animal", ["veterinary", "pet", "dog"]],
    ["law|legal", ["lawyer", "legal", "office"]],
    ["realestate|property|home", ["realestate", "house", "interior"]],
    ["salon|spa|beauty", ["salon", "spa", "beauty"]],
    ["hotel|resort", ["hotel", "lobby", "travel"]],
    ["travel|journey|flight", ["travel", "landscape", "vacation"]],
    ["construction|build|architect|interior", ["architecture", "construction", "design"]],
    ["photograph|camera|portfolio", ["photography", "camera", "creative"]],
    ["fashion|jewelry", ["fashion", "jewelry", "luxury"]],
    ["car|motor", ["car", "automobile", "showroom"]],
    ["electronic|tech|cyber|software|startup", ["technology", "computer", "digital"]],
    ["furniture", ["furniture", "interior", "home"]],
    ["finance|insurance|investment", ["finance", "business", "office"]],
    ["logistics|delivery|warehouse", ["logistics", "warehouse", "delivery"]],
    ["ecommerce|commerce|retail", ["shopping", "retail", "store"]],
    ["event|wedding", ["event", "wedding", "celebration"]],
    ["ngo|community", ["community", "volunteer", "people"]],
  ];
  const found = matches.find(([pattern]) => new RegExp(pattern).test(q));
  return (found?.[1] ?? ["business", "creative", "workspace"]).join(",");
}

function hashString(value: string) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash) || 1;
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
