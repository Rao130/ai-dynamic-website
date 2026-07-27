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
  const seed = slugify(query) || "brand";
  return `https://picsum.photos/seed/${encodeURIComponent(
    seed
  )}/${width}/${height}`;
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
