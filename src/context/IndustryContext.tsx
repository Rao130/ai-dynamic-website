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
import { isSafeCanvaUrl, isSafeImageDataUrl } from "@/lib/security";

interface IndustryContextValue {
  /** Currently active industry's full content, or null = agency landing page */
  industry: IndustryContent | null;
  industryId: string | null;
  setIndustryId: (id: string | null) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  recents: string[];
  isTransitioning: boolean;
  customization: WebsiteCustomization;
  updateCustomization: (updates: Partial<WebsiteCustomization>) => void;
  resetCustomization: () => void;
  createWebsite: (industryId: string, businessName: string, tagline: string) => void;
  customAssets: CustomAssets | null;
  setCustomAssets: (assets: CustomAssets | null) => void;
  projects: WebsiteProject[];
  replaceProjects: (projects: WebsiteProject[]) => void;
  removeProject: (id: string) => void;
  updateProject: (id: string, updates: Partial<Omit<WebsiteProject, "id" | "createdAt" | "industryId">>) => void;
}

export type WebsiteCustomization = {
  colorMode: "original" | "ocean" | "violet" | "sunset" | "forest";
  shape: "soft" | "round" | "sharp";
  visualStyle: "clean" | "glass" | "aurora";
  motion: "calm" | "dynamic" | "cinematic";
  threeD: "off" | "simple" | "heavy" | "immersive";
  threeDStyle: "auto" | "orbit" | "prism" | "particles";
};

export type CustomAssets = {
  industryId: string;
  heroImage?: string;
  aboutImage?: string;
  galleryImages?: string[];
  canvaUrl?: string;
};

export type WebsiteProject = {
  id: string;
  industryId: string;
  businessName: string;
  tagline: string;
  createdAt: string;
  status: "draft" | "ready";
};

const IndustryContext = createContext<IndustryContextValue | null>(null);

const FAVORITES_KEY = "shapeshift.favorites";
const RECENTS_KEY = "shapeshift.recents";
const ACTIVE_KEY = "shapeshift.activeIndustry";
const CUSTOMIZATION_KEY = "shapeshift.customization";
const WEBSITE_BRIEF_KEY = "shapeshift.websiteBrief";
const CUSTOM_ASSETS_KEY = "shapeshift.customAssets";
const PROJECTS_KEY = "shapeshift.projects";
const MAX_RECENTS = 5;
const DEFAULT_CUSTOMIZATION: WebsiteCustomization = {
  colorMode: "original",
  shape: "soft",
  visualStyle: "clean",
  motion: "calm",
  threeD: "simple",
  threeDStyle: "auto",
};

type WebsiteBrief = { industryId: string; businessName: string; tagline: string } | null;

const COLOR_PRESETS: Record<Exclude<WebsiteCustomization["colorMode"], "original">, [string, string]> = {
  ocean: ["8 145 178", "45 212 191"],
  violet: ["124 58 237", "244 114 182"],
  sunset: ["234 88 12", "251 191 36"],
  forest: ["22 101 52", "132 204 22"],
};

/**
 * Converts an industry's ThemeTokens into CSS custom properties and
 * injects them on <html>. Every Tailwind utility that references
 * `brand-*` / `surface-*` / `ink-*` / `font-heading` / `font-body`
 * instantly repaints — this single effect is what makes "the entire
 * website transforms, no reload" actually happen.
 */
function applyTheme(industry: IndustryContent | null, customization: WebsiteCustomization) {
  const root = document.documentElement;
  if (!industry) {
    root.removeAttribute("data-industry");
    root.removeAttribute("data-mood");
    root.removeAttribute("data-visual-style");
    root.removeAttribute("data-motion");
    root.removeAttribute("data-3d");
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
  const preset = customization.colorMode === "original" ? null : COLOR_PRESETS[customization.colorMode];
  root.style.setProperty("--brand-primary", preset?.[0] ?? t.primary);
  root.style.setProperty("--brand-secondary", t.secondary);
  root.style.setProperty("--brand-accent", preset?.[1] ?? t.accent);
  // Do not set --surface / --ink directly here. Those are UI-mode tokens
  // controlled by .dark; these retain the industry's light-mode palette.
  root.style.setProperty("--industry-surface", t.surface);
  root.style.setProperty("--industry-surface-muted", t.surfaceMuted);
  root.style.setProperty("--industry-ink", t.ink);
  root.style.setProperty("--industry-ink-muted", t.inkMuted);
  root.style.setProperty("--radius", customization.shape === "round" ? "1.75rem" : customization.shape === "sharp" ? "0.25rem" : t.radius);
  root.style.setProperty("--font-heading", `"${t.headingFont}", system-ui, sans-serif`);
  root.style.setProperty("--font-body", `"${t.bodyFont}", system-ui, sans-serif`);
  root.setAttribute("data-industry", industry.id);
  root.setAttribute("data-mood", t.mood);
  root.setAttribute("data-visual-style", customization.visualStyle);
  root.setAttribute("data-motion", customization.motion);
  root.setAttribute("data-3d", customization.threeD);
}

export function IndustryProvider({ children }: { children: ReactNode }) {
  const [industryId, setIndustryIdState] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recents, setRecents] = useState<string[]>([]);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [customization, setCustomization] = useState<WebsiteCustomization>(DEFAULT_CUSTOMIZATION);
  const [websiteBrief, setWebsiteBrief] = useState<WebsiteBrief>(null);
  const [customAssets, setCustomAssetsState] = useState<CustomAssets | null>(null);
  const [projects, setProjects] = useState<WebsiteProject[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted state from localStorage on mount (client only).
  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem(FAVORITES_KEY);
      const storedRecents = localStorage.getItem(RECENTS_KEY);
      if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
      if (storedRecents) setRecents(JSON.parse(storedRecents));
      // Never restore an old demo as the default page. The home page should
      // always open as Rao-Agency; a demo opens only from a user selection or
      // an explicit ?industry= shared link.
      localStorage.removeItem(ACTIVE_KEY);
      const storedCustomization = localStorage.getItem(CUSTOMIZATION_KEY);
      if (storedCustomization) setCustomization({ ...DEFAULT_CUSTOMIZATION, ...JSON.parse(storedCustomization) });
      const storedBrief = localStorage.getItem(WEBSITE_BRIEF_KEY);
      if (storedBrief) setWebsiteBrief(JSON.parse(storedBrief));
      const storedAssets = localStorage.getItem(CUSTOM_ASSETS_KEY);
      if (storedAssets) setCustomAssetsState(JSON.parse(storedAssets));
      const storedProjects = localStorage.getItem(PROJECTS_KEY);
      if (storedProjects) setProjects(JSON.parse(storedProjects));
    } catch {
      // localStorage unavailable (e.g. privacy mode) — fail silently, app still works
    } finally {
      setHydrated(true);
    }
  }, []);

  const industry = useMemo(() => {
    const selected = industryId ? getIndustryById(industryId) ?? null : null;
    if (!selected || websiteBrief?.industryId !== selected.id) return selected;
    return { ...selected, companyName: websiteBrief.businessName || selected.companyName, tagline: websiteBrief.tagline || selected.tagline };
  }, [industryId, websiteBrief]);

  // Repaint the whole app whenever the active industry changes.
  useEffect(() => {
    if (!hydrated) return;
    applyTheme(industry, customization);
  }, [industry, customization, hydrated]);

  const updateCustomization = useCallback((updates: Partial<WebsiteCustomization>) => {
    setCustomization((current) => {
      const next = { ...current, ...updates };
      try {
        localStorage.setItem(CUSTOMIZATION_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const resetCustomization = useCallback(() => {
    setCustomization(DEFAULT_CUSTOMIZATION);
    try {
      localStorage.removeItem(CUSTOMIZATION_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const createWebsite = useCallback((nextIndustryId: string, businessName: string, tagline: string) => {
    const brief = { industryId: nextIndustryId, businessName, tagline };
    setWebsiteBrief(brief);
    try {
      localStorage.setItem(WEBSITE_BRIEF_KEY, JSON.stringify(brief));
    } catch {
      /* ignore */
    }
    setProjects((current) => {
      const existing = current.find((project) => project.industryId === nextIndustryId && project.businessName === businessName);
      if (existing) return current;
      const project: WebsiteProject = {
        id: crypto.randomUUID(),
        industryId: nextIndustryId,
        businessName,
        tagline,
        createdAt: new Date().toISOString(),
        status: "draft",
      };
      const next = [project, ...current].slice(0, 20);
      try { localStorage.setItem(PROJECTS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const removeProject = useCallback((id: string) => {
    setProjects((current) => {
      const next = current.filter((project) => project.id !== id);
      try { localStorage.setItem(PROJECTS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const replaceProjects = useCallback((next: WebsiteProject[]) => {
    setProjects(next);
    try { localStorage.setItem(PROJECTS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }, []);

  const updateProject = useCallback((id: string, updates: Partial<Omit<WebsiteProject, "id" | "createdAt" | "industryId">>) => {
    setProjects((current) => {
      const next = current.map((project) => project.id === id ? { ...project, ...updates } : project);
      try { localStorage.setItem(PROJECTS_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  }, []);

  const setCustomAssets = useCallback((assets: CustomAssets | null) => {
    const safeAssets = assets
      ? {
          industryId: assets.industryId,
          heroImage: assets.heroImage && isSafeImageDataUrl(assets.heroImage) ? assets.heroImage : undefined,
          aboutImage: assets.aboutImage && isSafeImageDataUrl(assets.aboutImage) ? assets.aboutImage : undefined,
          galleryImages: assets.galleryImages?.filter(isSafeImageDataUrl).slice(0, 4),
          canvaUrl: assets.canvaUrl && isSafeCanvaUrl(assets.canvaUrl) ? assets.canvaUrl : undefined,
        }
      : null;
    setCustomAssetsState(safeAssets);
    try {
      if (safeAssets) localStorage.setItem(CUSTOM_ASSETS_KEY, JSON.stringify(safeAssets));
      else localStorage.removeItem(CUSTOM_ASSETS_KEY);
    } catch {
      /* Uploaded images may exceed browser storage limits; the current page still previews them. */
    }
  }, []);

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
    customization,
    updateCustomization,
    resetCustomization,
    createWebsite,
    customAssets: customAssets?.industryId === industryId ? customAssets : null,
    setCustomAssets,
    projects,
    replaceProjects,
    removeProject,
    updateProject,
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
