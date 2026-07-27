"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { IndustryContent } from "@/data/types";
import {
  DEFAULT_INDUSTRY_ID,
  INDUSTRY_REGISTRY,
  getIndustryById,
} from "@/data/industries/registry";

interface IndustryContextValue {
  /** Currently active industry's full content, or null = agency landing page */
  industry: IndustryContent | null;
  industryId: string | null;
  setIndustryId: (id: string | null) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  recents: string[];
  isTransitioning: boolean;
}

const IndustryContext = createContext<IndustryContextValue | null>(null);

const FAVORITES_KEY = "shapeshift.favorites";
const RECENTS_KEY = "shapeshift.recents";
const ACTIVE_KEY = "shapeshift.activeIndustry";
const MAX_RECENTS = 5;

/**
 * Converts an industry's ThemeTokens into CSS custom properties and
 * injects them on <html>. Every Tailwind utility that references
 * `brand-*` / `surface-*` / `ink-*` / `font-heading` / `font-body`
 * instantly repaints — this single effect is what makes "the entire
 * website transforms, no reload" actually happen.
 */
function applyTheme(industry: IndustryContent | null) {
  const root = document.documentElement;
  if (!industry) {
    root.removeAttribute("data-industry");
    root.removeAttribute("data-mood");
    [
      "--brand-primary",
      "--brand-secondary",
      "--brand-accent",
      "--industry-surface",
      "--industry-surface-muted",
      "--industry-ink",
      "--industry-ink-muted",
      "--radius",
      "--font-heading",
      "--font-body",
    ].forEach((property) => root.style.removeProperty(property));
    return;
  }
  const t = industry.theme;
  root.style.setProperty("--brand-primary", t.primary);
  root.style.setProperty("--brand-secondary", t.secondary);
  root.style.setProperty("--brand-accent", t.accent);
  // Do not set --surface / --ink directly here. Those are UI-mode tokens
  // controlled by .dark; these retain the industry's light-mode palette.
  root.style.setProperty("--industry-surface", t.surface);
  root.style.setProperty("--industry-surface-muted", t.surfaceMuted);
  root.style.setProperty("--industry-ink", t.ink);
  root.style.setProperty("--industry-ink-muted", t.inkMuted);
  root.style.setProperty("--radius", t.radius);
  root.style.setProperty("--font-heading", `"${t.headingFont}", system-ui, sans-serif`);
  root.style.setProperty("--font-body", `"${t.bodyFont}", system-ui, sans-serif`);
  root.setAttribute("data-industry", industry.id);
  root.setAttribute("data-mood", t.mood);
}

export function IndustryProvider({ children }: { children: ReactNode }) {
  const [industryId, setIndustryIdState] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recents, setRecents] = useState<string[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted state from localStorage on mount (client only).
  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      const storedRecents = localStorage.getItem(RECENTS_KEY);
      const storedActive = localStorage.getItem(ACTIVE_KEY);
      if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
      if (storedRecents) setRecents(JSON.parse(storedRecents));
      if (storedActive && getIndustryById(storedActive)) {
        setIndustryIdState(storedActive);
      }
    } catch {
      // localStorage unavailable (e.g. privacy mode) — fail silently, app still works
    } finally {
      setHydrated(true);
    }
  }, []);

  const industry = useMemo(
    () => (industryId ? getIndustryById(industryId) ?? null : null),
    [industryId]
  );

  // Repaint the whole app whenever the active industry changes.
  useEffect(() => {
    if (!hydrated) return;
    applyTheme(industry);
  }, [industry, hydrated]);

  const setIndustryId = useCallback((id: string | null) => {
    setIsTransitioning(true);
    window.setTimeout(() => {
      setIndustryIdState(id);
      setIsTransitioning(false);
      if (id) {
        try {
          localStorage.setItem(ACTIVE_KEY, id);
        } catch {
          /* ignore */
        }
        setRecents((prev) => {
          const next = [id, ...prev.filter((r) => r !== id)].slice(0, MAX_RECENTS);
          try {
            localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
          } catch {
            /* ignore */
          }
          return next;
        });
      } else {
        try {
          localStorage.removeItem(ACTIVE_KEY);
        } catch {
          /* ignore */
        }
      }
    }, 220); // matches PageTransition exit duration
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value: IndustryContextValue = {
    industry,
    industryId,
    setIndustryId,
    favorites,
    toggleFavorite,
    recents,
    isTransitioning,
  };

  return <IndustryContext.Provider value={value}>{children}</IndustryContext.Provider>;
}

export function useIndustry() {
  const ctx = useContext(IndustryContext);
  if (!ctx) throw new Error("useIndustry must be used within IndustryProvider");
  return ctx;
}

export function useAllIndustries() {
  return INDUSTRY_REGISTRY;
}

export { DEFAULT_INDUSTRY_ID };
